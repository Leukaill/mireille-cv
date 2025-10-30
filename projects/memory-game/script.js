// Game variables
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval;
let gameStarted = false;

// Card icons
const cardIcons = [
    '🌸', '🦋', '🌺', '🌼',
    '🌷', '🌻', '🎀', '💖'
];

// DOM elements
const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const pairsDisplay = document.getElementById('pairs');
const restartBtn = document.getElementById('restartBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const winModal = document.getElementById('winModal');
const finalTime = document.getElementById('finalTime');
const finalMoves = document.getElementById('finalMoves');

// Initialize game
function initGame() {
    // Reset variables
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    gameStarted = false;
    
    // Clear timer
    clearInterval(timerInterval);
    
    // Update displays
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '0:00';
    pairsDisplay.textContent = '0/8';
    
    // Create card pairs
    const cardPairs = [...cardIcons, ...cardIcons];
    
    // Shuffle cards
    cardPairs.sort(() => Math.random() - 0.5);
    
    // Clear game board
    gameBoard.innerHTML = '';
    
    // Create card elements
    cardPairs.forEach((icon, index) => {
        const card = createCard(icon, index);
        cards.push(card);
        gameBoard.appendChild(card.element);
    });
}

// Create card element
function createCard(icon, index) {
    const cardElement = document.createElement('div');
    cardElement.className = 'card';
    cardElement.innerHTML = `
        <div class="card-front">
            <i class="fas fa-question"></i>
        </div>
        <div class="card-back">
            ${icon}
        </div>
    `;
    
    const card = {
        element: cardElement,
        icon: icon,
        isFlipped: false,
        isMatched: false
    };
    
    cardElement.addEventListener('click', () => flipCard(card));
    
    return card;
}

// Flip card
function flipCard(card) {
    // Start timer on first move
    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }
    
    // Check if card can be flipped
    if (card.isFlipped || card.isMatched || flippedCards.length === 2) {
        return;
    }
    
    // Flip card
    card.isFlipped = true;
    card.element.classList.add('flipped');
    flippedCards.push(card);
    
    // Check for match
    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}

// Check if cards match
function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.icon === card2.icon) {
        // Match found
        setTimeout(() => {
            card1.isMatched = true;
            card2.isMatched = true;
            card1.element.classList.add('matched');
            card2.element.classList.add('matched');
            matchedPairs++;
            pairsDisplay.textContent = `${matchedPairs}/8`;
            flippedCards = [];
            
            // Check if game is won
            if (matchedPairs === 8) {
                setTimeout(showWinModal, 500);
            }
        }, 500);
    } else {
        // No match
        setTimeout(() => {
            card1.isFlipped = false;
            card2.isFlipped = false;
            card1.element.classList.remove('flipped');
            card2.element.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

// Start timer
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

// Show win modal
function showWinModal() {
    clearInterval(timerInterval);
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    finalTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    finalMoves.textContent = moves;
    winModal.classList.add('active');
    createConfetti();
}

// Create confetti effect
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    const colors = ['#FFB6D9', '#D5AAFF', '#B4E7CE', '#FFD4B2', '#C4E4FF'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `fall ${2 + Math.random() * 3}s linear`;
        confettiContainer.appendChild(confetti);
    }
}

// Add confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(500px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners
restartBtn.addEventListener('click', () => {
    initGame();
    winModal.classList.remove('active');
});

playAgainBtn.addEventListener('click', () => {
    winModal.classList.remove('active');
    initGame();
});

// Initialize game on load
initGame();
