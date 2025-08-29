/**
 * EN: Logic for the Memory Game.
 * PL: Logika dla Gry Pamięciowej.
 */

let memoryT, showConfirmationModal;

export function initializeMemoryGame(dependencies) {
    memoryT = dependencies.t;
    showConfirmationModal = dependencies.showConfirmationModal;

    // --- DOM Elements ---
    const board = document.getElementById('memory-game-board');
    const movesCounter = document.getElementById('moves-counter');
    const timeCounter = document.getElementById('time-counter');
    const restartBtn = document.getElementById('restart-memory-game-btn');
    
    // --- Game State ---
    const icons = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
    let hasFlippedCard = false;
    let lockBoard = false; // EN: Prevents flipping more than two cards. / PL: Zapobiega odwróceniu więcej niż dwóch kart.
    let firstCard, secondCard;
    let moves = 0, seconds = 0, matchedPairs = 0;
    let memoryGameInterval = null;

    /**
     * EN: Starts or resets the game timer.
     * PL: Uruchamia lub resetuje stoper gry.
     */
    function startTimer() {
        if (memoryGameInterval) clearInterval(memoryGameInterval);
        seconds = 0;
        timeCounter.textContent = seconds;
        memoryGameInterval = setInterval(() => {
            seconds++;
            timeCounter.textContent = seconds;
        }, 1000);
    }

    /**
     * EN: Creates and shuffles the game board.
     * PL: Tworzy i tasuje planszę do gry.
     */
    function createBoard() {
        board.innerHTML = '';
        matchedPairs = 0;
        const cardIcons = [...icons, ...icons].sort(() => 0.5 - Math.random());
        cardIcons.forEach(icon => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('memory-card');
            cardElement.dataset.icon = icon;
            cardElement.innerHTML = `
                <div class="card-face card-front"></div>
                <div class="card-face card-back">${icon}</div>
            `;
            board.appendChild(cardElement);
            cardElement.addEventListener('click', flipCard);
        });
    }

    /**
     * EN: Handles the card flip logic.
     * PL: Obsługuje logikę odwracania kart.
     */
    function flipCard() {
        if (lockBoard || this === firstCard) return;
        this.classList.add('flipped');

        if (!hasFlippedCard) {
            // EN: First card flipped.
            // PL: Pierwsza odwrócona karta.
            hasFlippedCard = true;
            firstCard = this;
            if (moves === 0 && seconds === 0) startTimer();
        } else {
            // EN: Second card flipped.
            // PL: Druga odwrócona karta.
            secondCard = this;
            moves++;
            movesCounter.textContent = moves;
            checkForMatch();
        }
    }

    /**
     * EN: Checks if the two flipped cards match.
     * PL: Sprawdza, czy dwie odwrócone karty pasują do siebie.
     */
    function checkForMatch() {
        firstCard.dataset.icon === secondCard.dataset.icon ? disableCards() : unflipCards();
    }

    /**
     * EN: Disables matching cards and checks for a win condition.
     * PL: Blokuje pasujące karty i sprawdza warunek zwycięstwa.
     */
    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        matchedPairs++;
        if (matchedPairs === icons.length) {
            clearInterval(memoryGameInterval);
            setTimeout(() => showConfirmationModal(memoryT('memoryGameWin', { moves, time: seconds }), restartGame), 500);
        }
        resetBoardState();
    }

    /**
     * EN: Flips non-matching cards back over.
     * PL: Odwraca niepasujące karty z powrotem.
     */
    function unflipCards() {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetBoardState();
        }, 1200);
    }

    /**
     * EN: Resets the state for the next turn.
     * PL: Resetuje stan na potrzeby następnej tury.
     */
    function resetBoardState() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }

    /**
     * EN: Resets the entire game to its initial state.
     * PL: Resetuje całą grę do stanu początkowego.
     */
    function restartGame() {
        if (memoryGameInterval) clearInterval(memoryGameInterval);
        moves = 0;
        seconds = 0;
        movesCounter.textContent = moves;
        timeCounter.textContent = seconds;
        resetBoardState();
        createBoard();
    }

    // --- Event Listeners ---
    restartBtn.addEventListener('click', restartGame);
    
    // EN: Initialize the game on page load.
    // PL: Inicjalizuj grę przy załadowaniu strony.
    restartGame();

    // EN: Return a cleanup function to stop the timer when the user navigates away.
    // PL: Zwróć funkcję czyszczącą, aby zatrzymać stoper, gdy użytkownik opuści stronę.
    const cleanup = () => {
        clearInterval(memoryGameInterval);
    };
    return [cleanup];
}

