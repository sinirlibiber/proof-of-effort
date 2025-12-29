;; Proof of Effort Smart Contract
;; Users stake STX, check-in daily, and earn NFT badges for completing challenges

;; ============================================
;; CONSTANTS
;; ============================================

;; Contract owner (deployer)
(define-constant CONTRACT_OWNER tx-sender)

;; Error codes
(define-constant ERR_NOT_AUTHORIZED (err u100))
(define-constant ERR_CHALLENGE_NOT_FOUND (err u101))
(define-constant ERR_CHALLENGE_ALREADY_EXISTS (err u102))
(define-constant ERR_CHALLENGE_NOT_ACTIVE (err u103))
(define-constant ERR_ALREADY_CHECKED_IN_TODAY (err u104))
(define-constant ERR_CHALLENGE_NOT_ENDED (err u105))
(define-constant ERR_CHALLENGE_ALREADY_FINALIZED (err u106))
(define-constant ERR_INVALID_DURATION (err u107))
(define-constant ERR_INSUFFICIENT_STAKE (err u108))
(define-constant ERR_TRANSFER_FAILED (err u109))

;; Blocks per day (approximately 144 blocks on Stacks, ~10 min per block)
(define-constant BLOCKS_PER_DAY u144)

;; Minimum stake amount (1 STX = 1,000,000 microSTX)
(define-constant MIN_STAKE u1000000)

;; ============================================
;; NFT DEFINITION - Proof of Effort Badge
;; ============================================

(define-non-fungible-token proof-of-effort-badge uint)

;; NFT token ID counter
(define-data-var nft-counter uint u0)

;; ============================================
;; DATA MAPS
;; ============================================

;; Challenge data structure
;; Maps user principal to their challenge details
(define-map challenges
  principal
  {
    stake-amount: uint,        ;; Amount of STX staked (in microSTX)
    start-block: uint,         ;; Block height when challenge started
    duration-days: uint,       ;; Duration of challenge in days
    check-ins: uint,           ;; Number of successful check-ins
    last-check-in-day: uint,   ;; Last day number the user checked in
    is-active: bool,           ;; Whether challenge is still active
    is-finalized: bool         ;; Whether challenge has been finalized
  }
)

;; Track which NFTs belong to which challenge completions
(define-map nft-metadata
  uint
  {
    owner: principal,
    completed-at: uint,
    duration-days: uint,
    check-ins: uint
  }
)

;; ============================================
;; READ-ONLY FUNCTIONS
;; ============================================

;; Get challenge details for a user
(define-read-only (get-challenge (user principal))
  (map-get? challenges user)
)

;; Get current block height
(define-read-only (get-current-block)
  block-height
)

;; Calculate which day of the challenge we're on (1-indexed)
(define-read-only (get-current-day (user principal))
  (let
    (
      (challenge (unwrap! (map-get? challenges user) u0))
      (start-block (get start-block challenge))
      (blocks-elapsed (- block-height start-block))
    )
    (+ (/ blocks-elapsed BLOCKS_PER_DAY) u1)
  )
)

;; Check if user can check-in today
(define-read-only (can-check-in (user principal))
  (let
    (
      (challenge (unwrap! (map-get? challenges user) false))
      (current-day (get-current-day user))
      (last-check-in (get last-check-in-day challenge))
      (duration (get duration-days challenge))
      (is-active (get is-active challenge))
    )
    (and 
      is-active
      (> current-day last-check-in)
      (<= current-day duration)
    )
  )
)

;; Check if challenge has ended
(define-read-only (is-challenge-ended (user principal))
  (let
    (
      (challenge (unwrap! (map-get? challenges user) false))
      (current-day (get-current-day user))
      (duration (get duration-days challenge))
    )
    (> current-day duration)
  )
)

;; Check if user completed the challenge successfully
(define-read-only (is-challenge-successful (user principal))
  (let
    (
      (challenge (unwrap! (map-get? challenges user) false))
      (check-ins (get check-ins challenge))
      (duration (get duration-days challenge))
    )
    (>= check-ins duration)
  )
)

;; Get NFT metadata
(define-read-only (get-nft-metadata (token-id uint))
  (map-get? nft-metadata token-id)
)

;; Get total NFTs minted
(define-read-only (get-total-nfts)
  (var-get nft-counter)
)

;; ============================================
;; PUBLIC FUNCTIONS
;; ============================================

;; Create a new challenge by staking STX
;; @param duration-days: Number of days for the challenge (1-30)
(define-public (create-challenge (duration-days uint))
  (let
    (
      (stake-amount (stx-get-balance tx-sender))
    )
    ;; Validate duration (1-30 days)
    (asserts! (and (>= duration-days u1) (<= duration-days u30)) ERR_INVALID_DURATION)
    
    ;; Check user doesn't already have an active challenge
    (asserts! 
      (is-none (map-get? challenges tx-sender))
      ERR_CHALLENGE_ALREADY_EXISTS
    )
    
    ;; Stake amount is passed as STX transfer
    ;; This function should be called with STX post-conditions
    (ok true)
  )
)

;; Create a new challenge with specific stake amount
;; @param duration-days: Number of days for the challenge (1-30)
;; @param stake-amount: Amount of STX to stake (in microSTX)
(define-public (create-challenge-with-stake (duration-days uint) (stake-amount uint))
  (begin
    ;; Validate duration (1-30 days)
    (asserts! (and (>= duration-days u1) (<= duration-days u30)) ERR_INVALID_DURATION)
    
    ;; Validate minimum stake
    (asserts! (>= stake-amount MIN_STAKE) ERR_INSUFFICIENT_STAKE)
    
    ;; Check user doesn't already have an active challenge
    (asserts! 
      (is-none (map-get? challenges tx-sender))
      ERR_CHALLENGE_ALREADY_EXISTS
    )
    
    ;; Transfer STX from user to contract
    (try! (stx-transfer? stake-amount tx-sender (as-contract tx-sender)))
    
    ;; Create the challenge entry
    (map-set challenges tx-sender {
      stake-amount: stake-amount,
      start-block: block-height,
      duration-days: duration-days,
      check-ins: u0,
      last-check-in-day: u0,
      is-active: true,
      is-finalized: false
    })
    
    (ok true)
  )
)

;; Daily check-in function
;; User must call this once per day to record their effort
(define-public (check-in)
  (let
    (
      (challenge (unwrap! (map-get? challenges tx-sender) ERR_CHALLENGE_NOT_FOUND))
      (current-day (get-current-day tx-sender))
      (last-check-in (get last-check-in-day challenge))
      (duration (get duration-days challenge))
      (is-active (get is-active challenge))
      (current-check-ins (get check-ins challenge))
    )
    ;; Verify challenge is active
    (asserts! is-active ERR_CHALLENGE_NOT_ACTIVE)
    
    ;; Verify we haven't already checked in today
    (asserts! (> current-day last-check-in) ERR_ALREADY_CHECKED_IN_TODAY)
    
    ;; Verify we're still within the challenge duration
    (asserts! (<= current-day duration) ERR_CHALLENGE_NOT_ACTIVE)
    
    ;; Update check-in data
    (map-set challenges tx-sender 
      (merge challenge {
        check-ins: (+ current-check-ins u1),
        last-check-in-day: current-day
      })
    )
    
    (ok current-day)
  )
)

;; Finalize challenge after duration ends
;; If successful: return stake + mint NFT
;; If failed: burn the stake
(define-public (finalize-challenge)
  (let
    (
      (challenge (unwrap! (map-get? challenges tx-sender) ERR_CHALLENGE_NOT_FOUND))
      (current-day (get-current-day tx-sender))
      (duration (get duration-days challenge))
      (check-ins (get check-ins challenge))
      (stake-amount (get stake-amount challenge))
      (is-active (get is-active challenge))
      (is-finalized (get is-finalized challenge))
    )
    ;; Verify challenge is active and not already finalized
    (asserts! is-active ERR_CHALLENGE_NOT_ACTIVE)
    (asserts! (not is-finalized) ERR_CHALLENGE_ALREADY_FINALIZED)
    
    ;; Verify challenge duration has ended
    (asserts! (> current-day duration) ERR_CHALLENGE_NOT_ENDED)
    
    ;; Check if challenge was successful (all check-ins completed)
    (if (>= check-ins duration)
      ;; SUCCESS: Return stake and mint NFT
      (begin
        ;; Return staked STX to user
        (try! (as-contract (stx-transfer? stake-amount tx-sender tx-sender)))
        
        ;; Mint NFT badge
        (try! (mint-badge tx-sender duration check-ins))
        
        ;; Mark challenge as finalized
        (map-set challenges tx-sender 
          (merge challenge {
            is-active: false,
            is-finalized: true
          })
        )
        
        (ok true)
      )
      ;; FAILURE: Burn the stake (keep in contract / send to burn address)
      (begin
        ;; Mark challenge as finalized (stake remains in contract = burned)
        (map-set challenges tx-sender 
          (merge challenge {
            is-active: false,
            is-finalized: true
          })
        )
        
        (ok false)
      )
    )
  )
)

;; Cancel an active challenge (forfeit stake)
;; This allows users to abandon a challenge early, but they lose their stake
(define-public (cancel-challenge)
  (let
    (
      (challenge (unwrap! (map-get? challenges tx-sender) ERR_CHALLENGE_NOT_FOUND))
      (is-active (get is-active challenge))
    )
    ;; Verify challenge is active
    (asserts! is-active ERR_CHALLENGE_NOT_ACTIVE)
    
    ;; Mark as finalized (stake is forfeited)
    (map-set challenges tx-sender 
      (merge challenge {
        is-active: false,
        is-finalized: true
      })
    )
    
    (ok true)
  )
)

;; ============================================
;; PRIVATE FUNCTIONS
;; ============================================

;; Mint a Proof of Effort NFT badge
(define-private (mint-badge (recipient principal) (duration uint) (check-ins uint))
  (let
    (
      (token-id (+ (var-get nft-counter) u1))
    )
    ;; Mint the NFT
    (try! (nft-mint? proof-of-effort-badge token-id recipient))
    
    ;; Store metadata
    (map-set nft-metadata token-id {
      owner: recipient,
      completed-at: block-height,
      duration-days: duration,
      check-ins: check-ins
    })
    
    ;; Increment counter
    (var-set nft-counter token-id)
    
    (ok token-id)
  )
)

;; ============================================
;; ADMIN FUNCTIONS (for future use)
;; ============================================

;; Withdraw burned/forfeited stakes (only contract owner)
;; This could be used for community treasury, rewards pool, etc.
(define-public (withdraw-forfeited (amount uint) (recipient principal))
  (begin
    (asserts! (is-eq tx-sender CONTRACT_OWNER) ERR_NOT_AUTHORIZED)
    (as-contract (stx-transfer? amount tx-sender recipient))
  )
)

