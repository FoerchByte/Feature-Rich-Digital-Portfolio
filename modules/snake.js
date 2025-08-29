/**
 * EN: Logic for the classic Snake game, including touch controls.
 * PL: Logika dla klasycznej gry w Węża, w tym sterowanie dotykowe.
 */

let snakeT;
let canvas, ctx;
let scoreEl, highScoreEl, gameOverEl, startMessageEl;

// --- Game Settings ---
// --- Ustawienia Gry ---
const gridSize = 20; // EN: The size of each grid cell (and snake segment) in pixels. / PL: Rozmiar każdej komórki siatki (i segmentu węża) w pikselach.
let snake, food, score, highScore, direction, gameInterval, isPaused, isGameOver, isGameStarted;

// --- Touch Controls State ---
// --- Stan Sterowania Dotykowego ---
let touchStartX = 0;
let touchStartY = 0;
const touchThreshold = 20; // EN: Minimum pixel distance to register a swipe. / PL: Minimalna odległość w pikselach, aby zarejestrować ruch.

/**
 * EN: Draws a single square on the canvas.
 * PL: Rysuje pojedynczy kwadrat na planszy (canvas).
 * @param {number} x - The x-coordinate on the grid.
 * @param {number} y - The y-coordinate on the grid.
 * @param {string} color - The color of the square.
 */
function draw(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x * gridSize, y * gridSize, gridSize, gridSize);
}

/**
 * EN: The main game loop, responsible for updating the game state and re-rendering.
 * PL: Główna pętla gry, odpowiedzialna za aktualizację stanu gry i ponowne rysowanie.
 */
function gameLoop() {
    if (isPaused || isGameOver) return;

    const head = { ...snake[0] }; // EN: Create a new head based on the current one. / PL: Stwórz nową głowę na podstawie obecnej.

    // EN: Move the head in the current direction.
    // PL: Przesuń głowę w bieżącym kierunku.
    switch (direction) {
        case 'up': head.y--; break;
        case 'down': head.y++; break;
        case 'left': head.x--; break;
        case 'right': head.x++; break;
    }

    // EN: Check for collisions with walls.
    // PL: Sprawdź kolizje ze ścianami.
    if (head.x < 0 || head.x * gridSize >= canvas.width || head.y < 0 || head.y * gridSize >= canvas.height) {
        endGame();
        return;
    }

    // EN: Check for collisions with the snake's own body.
    // PL: Sprawdź kolizje z własnym ciałem węża.
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return;
        }
    }

    snake.unshift(head); // EN: Add the new head to the front of the snake. / PL: Dodaj nową głowę na początek węża.

    // EN: Check if the snake has eaten the food.
    // PL: Sprawdź, czy wąż zjadł jedzenie.
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreEl.textContent = score;
        generateFood();
    } else {
        snake.pop(); // EN: Remove the tail if no food was eaten. / PL: Usuń ogon, jeśli nie zjedzono jedzenia.
    }

    // EN: Re-draw the entire game board.
    // PL: Narysuj całą planszę od nowa.
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    snake.forEach((segment, index) => draw(segment.x, segment.y, index === 0 ? '#3498db' : '#2980b9'));
    draw(food.x, food.y, '#e74c3c');
}

/**
 * EN: Generates new food at a random position on the board.
 * PL: Generuje nowe jedzenie w losowym miejscu na planszy.
 */
function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
    // EN: Ensure food does not spawn on the snake.
    // PL: Upewnij się, że jedzenie nie pojawia się na wężu.
    for (const segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            generateFood(); // EN: Regenerate if collision detected. / PL: Wygeneruj ponownie, jeśli wykryto kolizję.
            return;
        }
    }
}

/**
 * EN: Sets up a new game, resetting all state variables.
 * PL: Ustawia nową grę, resetując wszystkie zmienne stanu.
 */
function setupNewGame() {
    if (gameInterval) clearInterval(gameInterval);

    snake = [{ x: 10, y: 10 }];
    direction = 'right';
    score = 0;
    isPaused = false;
    isGameOver = false;
    isGameStarted = false;

    scoreEl.textContent = score;
    highScore = localStorage.getItem('snakeHighScore') || 0;
    highScoreEl.textContent = highScore;
    gameOverEl.classList.add('hidden');
    startMessageEl.classList.remove('hidden');

    generateFood();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    snake.forEach((segment, index) => draw(segment.x, segment.y, index === 0 ? '#3498db' : '#2980b9'));
    draw(food.x, food.y, '#e74c3c');
}

/**
 * EN: Starts the game loop after the first user interaction.
 * PL: Uruchamia pętlę gry po pierwszej interakcji użytkownika.
 */
function startGameLoop() {
    if (isGameStarted) return;
    isGameStarted = true;
    startMessageEl.classList.add('hidden');
    gameInterval = setInterval(gameLoop, 100);
}

/**
 * EN: Ends the current game and updates the high score.
 * PL: Kończy bieżącą grę i aktualizuje najlepszy wynik.
 */
function endGame() {
    isGameOver = true;
    clearInterval(gameInterval);
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore);
        highScoreEl.textContent = highScore;
    }
    gameOverEl.classList.remove('hidden');
}

/**
 * EN: Handles keyboard input for controlling the snake.
 * PL: Obsługuje wprowadzanie z klawiatury do sterowania wężem.
 * @param {KeyboardEvent} e - The keydown event.
 */
function handleKeyDown(e) {
    if (!isGameStarted) {
        startGameLoop();
    }
    
    const key = e.key;
    if (key === ' ' || key === 'p' || key === 'P') {
        isPaused = !isPaused;
        return;
    }
    const newDirection = {
        'ArrowUp': 'up', 'w': 'up', 'W': 'up',
        'ArrowDown': 'down', 's': 'down', 'S': 'down',
        'ArrowLeft': 'left', 'a': 'left', 'A': 'left',
        'ArrowRight': 'right', 'd': 'right', 'D': 'right'
    }[key];

    if (newDirection) {
        const isOpposite = (dir1, dir2) =>
            (dir1 === 'up' && dir2 === 'down') || (dir1 === 'down' && dir2 === 'up') ||
            (dir1 === 'left' && dir2 === 'right') || (dir1 === 'right' && dir2 === 'left');

        // EN: Prevent the snake from reversing on itself.
        // PL: Zapobiegaj odwróceniu węża na samego siebie.
        if (!isOpposite(direction, newDirection)) {
            direction = newDirection;
        }
    }
}

/**
 * EN: Handles the start of a touch gesture for swipe controls.
 * PL: Obsługuje początek gestu dotykowego dla sterowania przesunięciem.
 * @param {TouchEvent} e - The touchstart event.
 */
function handleTouchStart(e) {
    e.preventDefault();
    const firstTouch = e.touches[0];
    touchStartX = firstTouch.clientX;
    touchStartY = firstTouch.clientY;
}

/**
 * EN: Handles the movement of a touch gesture to determine swipe direction.
 * PL: Obsługuje ruch gestu dotykowego, aby określić kierunek przesunięcia.
 * @param {TouchEvent} e - The touchmove event.
 */
function handleTouchMove(e) {
    e.preventDefault();
    if (!touchStartX || !touchStartY) return;

    if (!isGameStarted) {
        startGameLoop();
    }

    const touchEndX = e.touches[0].clientX;
    const touchEndY = e.touches[0].clientY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    let newDirection = '';

    if (Math.abs(diffX) > Math.abs(diffY)) {
        // EN: Horizontal swipe.
        // PL: Przesunięcie poziome.
        if (Math.abs(diffX) > touchThreshold) {
            newDirection = diffX > 0 ? 'right' : 'left';
        }
    } else {
        // EN: Vertical swipe.
        // PL: Przesunięcie pionowe.
        if (Math.abs(diffY) > touchThreshold) {
            newDirection = diffY > 0 ? 'down' : 'up';
        }
    }

    const isOpposite = (dir1, dir2) =>
        (dir1 === 'up' && dir2 === 'down') || (dir1 === 'down' && dir2 === 'up') ||
        (dir1 === 'left' && dir2 === 'right') || (dir1 === 'right' && dir2 === 'left');

    if (newDirection && !isOpposite(direction, newDirection)) {
        direction = newDirection;
        // EN: Reset start position after a successful swipe to prevent multiple direction changes.
        // PL: Zresetuj pozycję startową po udanym przesunięciu, aby uniknąć wielokrotnych zmian kierunku.
        touchStartX = 0;
        touchStartY = 0;
    }
}

/**
 * EN: Main initialization function for the Snake game.
 * PL: Główna funkcja inicjalizująca dla gry w Węża.
 */
export function initializeSnakeGame(dependencies) {
    snakeT = dependencies.t;

    canvas = document.getElementById('snake-canvas');
    if (!canvas) return [];
    ctx = canvas.getContext('2d');
    scoreEl = document.getElementById('snake-score');
    highScoreEl = document.getElementById('snake-high-score');
    gameOverEl = document.getElementById('snake-game-over');
    startMessageEl = document.getElementById('snake-start-message');
    const restartBtn = document.getElementById('restart-snake-game-btn');

    // --- Event Listeners ---
    document.addEventListener('keydown', handleKeyDown);
    restartBtn.addEventListener('click', setupNewGame);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });

    setupNewGame();

    // EN: Return a cleanup function to remove event listeners and stop the game loop.
    // PL: Zwróć funkcję czyszczącą, aby usunąć nasłuchiwacze zdarzeń i zatrzymać pętlę gry.
    const cleanup = () => {
        clearInterval(gameInterval);
        document.removeEventListener('keydown', handleKeyDown);
    };

    return [cleanup];
}

