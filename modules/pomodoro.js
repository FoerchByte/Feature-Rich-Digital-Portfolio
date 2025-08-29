/**
 * EN: Logic for the Pomodoro Timer, including settings management and timer state.
 * PL: Logika dla Licznika Pomodoro, w tym zarządzanie ustawieniami i stanem licznika.
 */

let pomodoroT;

// --- State Variables ---
// --- Zmienne Stanu ---
let settings = {};
let currentMode = 'work'; // 'work', 'shortBreak', 'longBreak'
let remainingTime; // in seconds
let totalTime; // in seconds
let isPaused = true;
let timerInterval = null;

// --- DOM Elements ---
// --- Elementy DOM ---
let timeDisplay, startPauseBtn, resetBtn, saveBtn;
let workInput, shortBreakInput, longBreakInput;
let progressCircle;
let radius, circumference;
let announcer; // EN: For screen reader announcements. / PL: Do ogłoszeń dla czytników ekranu.

/**
 * EN: Saves the current timer settings to localStorage.
 * PL: Zapisuje bieżące ustawienia licznika w localStorage.
 */
function saveSettings() {
    settings.work = parseInt(workInput.value, 10);
    settings.shortBreak = parseInt(shortBreakInput.value, 10);
    settings.longBreak = parseInt(longBreakInput.value, 10);
    localStorage.setItem('pomodoroSettings', JSON.stringify(settings));

    if (!isPaused) pauseTimer();
    switchMode(currentMode, true); // EN: Reset the timer with new values. / PL: Zresetuj licznik z nowymi wartościami.
    
    // EN: User feedback for saving settings.
    // PL: Informacja zwrotna dla użytkownika o zapisaniu ustawień.
    saveBtn.textContent = pomodoroT('pomodoroSettingsSaved');
    saveBtn.classList.add('saved');
    if (announcer) announcer.textContent = pomodoroT('pomodoroSettingsSaved');
    setTimeout(() => {
        saveBtn.textContent = pomodoroT('pomodoroSaveSettings');
        saveBtn.classList.remove('saved');
    }, 1500);
}

/**
 * EN: Loads settings from localStorage or sets default values.
 * PL: Wczytuje ustawienia z localStorage lub ustawia wartości domyślne.
 */
function loadSettings() {
    const savedSettings = JSON.parse(localStorage.getItem('pomodoroSettings'));
    settings = {
        work: savedSettings?.work || 25,
        shortBreak: savedSettings?.shortBreak || 5,
        longBreak: savedSettings?.longBreak || 15,
    };
    workInput.value = settings.work;
    shortBreakInput.value = settings.shortBreak;
    longBreakInput.value = settings.longBreak;
}

/**
 * EN: Updates the time display, page title, and progress circle.
 * PL: Aktualizuje wyświetlacz czasu, tytuł strony i okrąg postępu.
 */
function updateDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    timeDisplay.textContent = formattedTime;
    document.title = `${formattedTime} - ${pomodoroT('pomodoroTimerTitle')}`;
    
    // EN: Update visual progress on the SVG circle.
    // PL: Aktualizuj wizualny postęp na okręgu SVG.
    const elapsedTime = totalTime - remainingTime;
    const progress = elapsedTime / totalTime;
    const offset = circumference * (1 - progress);
    progressCircle.style.strokeDashoffset = offset;
}

/**
 * EN: Switches the timer mode (work, short break, long break).
 * PL: Przełącza tryb licznika (praca, krótka przerwa, długa przerwa).
 * @param {string} mode - The mode to switch to ('work', 'shortBreak', 'longBreak').
 * @param {boolean} forceReset - Whether to force a reset of the timer.
 */
function switchMode(mode, forceReset = false) {
    if (!forceReset && mode === currentMode) return;
    currentMode = mode;
    pauseTimer();
    totalTime = settings[mode] * 60;
    remainingTime = totalTime;

    document.querySelectorAll('.pomodoro-modes button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    
    if (announcer) {
        let modeKey = {
            'work': 'pomodoroModeWork',
            'shortBreak': 'pomodoroModeShortBreak',
            'longBreak': 'pomodoroModeLongBreak'
        }[mode];
        announcer.textContent = `${pomodoroT(modeKey)}: ${settings[mode]} minutes.`;
    }
    updateDisplay();
}

/**
 * EN: Starts the timer countdown.
 * PL: Rozpoczyna odliczanie czasu.
 */
function startTimer() {
    isPaused = false;
    startPauseBtn.textContent = pomodoroT('pomodoroPause');
    if (announcer) announcer.textContent = "Timer started.";

    timerInterval = setInterval(() => {
        remainingTime--;
        updateDisplay();
        if (remainingTime < 0) {
            pauseTimer();
            if (announcer) announcer.textContent = "Time is up.";
            // EN: Optional: Automatically switch to the next mode.
            // PL: Opcjonalnie: Automatycznie przełącz na następny tryb.
        }
    }, 1000);
}

/**
 * EN: Pauses the timer countdown.
 * PL: Pauzuje odliczanie czasu.
 */
function pauseTimer() {
    if (!isPaused && announcer) announcer.textContent = "Timer paused.";
    isPaused = true;
    startPauseBtn.textContent = pomodoroT('pomodoroStart');
    clearInterval(timerInterval);
    document.title = pomodoroT('pomodoroTimerTitle');
}

/**
 * EN: Resets the timer to the initial value for the current mode.
 * PL: Resetuje licznik do wartości początkowej dla bieżącego trybu.
 */
function resetTimer() {
    pauseTimer();
    remainingTime = settings[currentMode] * 60;
    if (announcer) announcer.textContent = "Timer reset.";
    updateDisplay();
}

/**
 * EN: Main initialization function for the Pomodoro Timer module.
 * PL: Główna funkcja inicjalizująca dla modułu Licznik Pomodoro.
 */
export function initializePomodoroTimer(dependencies) {
    pomodoroT = dependencies.t;

    // --- DOM Element Caching ---
    timeDisplay = document.getElementById('pomodoro-time-display');
    startPauseBtn = document.getElementById('pomodoro-start-pause-btn');
    resetBtn = document.getElementById('pomodoro-reset-btn');
    saveBtn = document.getElementById('pomodoro-save-btn');
    workInput = document.getElementById('work-duration');
    shortBreakInput = document.getElementById('short-break-duration');
    longBreakInput = document.getElementById('long-break-duration');
    progressCircle = document.querySelector('.progress-ring-circle');
    announcer = document.getElementById('pomodoro-announcer');
    
    // --- SVG Circle Setup ---
    radius = progressCircle.r.baseVal.value;
    circumference = 2 * Math.PI * radius;
    progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    
    // --- Initial Setup ---
    loadSettings();
    switchMode('work', true);

    // --- Event Listeners ---
    startPauseBtn.addEventListener('click', () => isPaused ? startTimer() : pauseTimer());
    resetBtn.addEventListener('click', resetTimer);
    saveBtn.addEventListener('click', saveSettings);
    document.querySelector('.pomodoro-modes').addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') switchMode(e.target.dataset.mode);
    });

    // EN: Return a cleanup function to stop the timer when navigating away.
    // PL: Zwróć funkcję czyszczącą, aby zatrzymać stoper po opuszczeniu strony.
    const cleanup = () => {
        pauseTimer();
        document.title = pomodoroT('siteTitle');
    };
    return [cleanup];
}

