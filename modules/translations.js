/**
 * @file translations.js
 * @description This file stores all translation strings for the application, supporting multiple languages.
 * To add a new translation, simply add a new key-value pair to both the 'pl' and 'en' objects.
 * You can also add new language objects (e.g., 'de' for German).
 * @version 2.0.0
 * @author Your Name
 */

/**
 * @file translations.js
 * @description Ten plik przechowuje wszystkie tłumaczenia dla aplikacji, wspierając wiele języków.
 * Aby dodać nowe tłumaczenie, po prostu dodaj nową parę klucz-wartość do obiektów 'pl' i 'en'.
 * Możesz również dodawać nowe obiekty językowe (np. 'de' dla niemieckiego).
 * @version 2.0.0
 * @author Twoje Imię
 */

export const translations = {
    // Polish translations
    pl: {
        // --- Global & Navigation ---
        siteTitle: "Szablon SPA",
        navAbout: "O mnie",
        navProjects: "Projekty",
        navContact: "Kontakt",
        backToProjects: "‹ Wróć do projektów",
        loading: "Ładowanie...",
        confirmYes: "Tak",
        confirmNo: "Anuluj",

        // --- 'About Me' Page (Example Content) ---
        aboutTitle: "O mnie",
        aboutSubtitle: "Twórca Stron i Aplikacji Internetowych",
        aboutContent: "Witaj w moim cyfrowym portfolio! Jestem pasjonatem tworzenia nowoczesnych i interaktywnych rozwiązań internetowych. Moim celem jest pisanie czystego, wydajnego kodu i dbanie o jak najlepsze doświadczenia użytkownika (UX).",
        aboutSkillsTitle: "Moje Główne Technologie",
        aboutCtaProjects: "Zobacz moje projekty",
        aboutCtaCv: "Pobierz CV",
        timelineTitle: "Moje Doświadczenie i Edukacja",
        // EN: Example timeline entry. Add your own entries here.
        // PL: Przykładowy wpis na osi czasu. Dodaj tutaj własne wpisy.
        timelineWork1Title: "Stanowisko Pracy",
        timelineWork1Place: "Nazwa Firmy",
        timelineWork1Date: "Miesiąc RRRR - Obecnie",
        timelineWork1Desc: "Opis obowiązków i osiągnięć na tym stanowisku.",
        timelineEdu1Title: "Tytuł Naukowy/Kurs",
        timelineEdu1Place: "Nazwa Uczelni/Platformy",
        timelineEdu1Date: "Miesiąc RRRR - Miesiąc RRRR",
        timelineEdu1Desc: "Opis kierunku studiów, specjalizacji lub ukończonego kursu.",
        
        // --- 'Projects' Page ---
        projectsTitle: "Moje Projekty",
        projectsSubtitle: "Poniżej znajdują się przykładowe aplikacje. Kliknij na kartę, aby je wypróbować.",
        projectsCategoryAll: "Wszystkie",
        projectsCategoryTools: "Narzędzia",
        projectsCategoryCreative: "Kreatywne",
        projectsCategoryGames: "Gry",

        // --- Project Cards (Examples) ---
        todoCardTitle: "Aplikacja \"Lista Zadań\"",
        todoCardDesc: "Zaawansowana aplikacja To-Do z filtrowaniem, edycją i zapisem w pamięci.",
        pomodoroTimerCardTitle: "Licznik Pomodoro",
        pomodoroTimerCardDesc: "Prosty i konfigurowalny licznik czasu do zarządzania pracą i przerwami.",
        markdownEditorCardTitle: "Edytor Markdown",
        markdownEditorCardDesc: "Prosty edytor tekstu z podglądem na żywo sformatowanego tekstu.",
        snakeGameCardTitle: "Gra w Węża",
        snakeGameCardDesc: "Klasyczna gra zręcznościowa w węża, stworzona z użyciem HTML Canvas.",
        ticTacToeCardTitle: "Gra w Kółko i Krzyżyk",
        ticTacToeCardDesc: "Klasyczna gra logiczna z możliwością gry z komputerem.",
        memoryGameCardTitle: "Gra Pamięciowa",
        memoryGameCardDesc: "Klasyczna gra w dopasowywanie par kart z licznikiem ruchów i czasu.",

        // --- 'Contact' Page ---
        contactTitle: "Kontakt",
        contactContent: "Masz pytanie lub propozycję współpracy? Chętnie odpowiem na Twoją wiadomość. Skorzystaj z formularza poniżej.",
        contactFormTitle: "Napisz do mnie",
        formName: "Imię",
        formEmail: "Email",
        formMessage: "Wiadomość",
        formSend: "Wyślij",
        formSuccess: "Dziękujemy za wiadomość! Skontaktujemy się wkrótce.",
        formErrorEmpty: "To pole jest wymagane.",
        formErrorEmail: "Proszę podać poprawny adres e-mail.",
        
        // --- To-Do App ---
        todoTitle: "Lista Zadań",
        todoPlaceholder: "Co jest do zrobienia?",
        todoAddBtn: "Dodaj",
        // EN: Dynamic translation with pluralization for Polish.
        // PL: Dynamiczne tłumaczenie z obsługą liczby mnogiej dla języka polskiego.
        todoCounter: ({ count }) => (count === 1 ? `${count} zadanie pozostało` : (count > 1 && count < 5) ? `${count} zadania pozostały` : `${count} zadań pozostało`),
        todoFilterAll: "Wszystkie",
        todoFilterActive: "Aktywne",
        todoFilterCompleted: "Ukończone",
        todoClearCompleted: "Wyczyść ukończone",
        todoConfirmClear: ({ count }) => `Czy na pewno chcesz usunąć ${count} ukończonych zadań?`,

        // --- Markdown Editor ---
        markdownEditorTitle: "Edytor Markdown",
        markdownEditorSubtitle: "Wpisz tekst po lewej stronie, aby zobaczyć podgląd na żywo po prawej. Teraz z opcją sprawdzania pisowni!",
        markdownSpellcheckEnable: "Sprawdź pisownię",
        markdownSpellcheckDisable: "Ukryj błędy",

        // --- Pomodoro Timer ---
        pomodoroTimerTitle: "Licznik Pomodoro",
        pomodoroModeWork: "Praca",
        pomodoroModeShortBreak: "Krótka Przerwa",
        pomodoroModeLongBreak: "Długa Przerwa",
        pomodoroStart: "Start",
        pomodoroPause: "Pauza",
        pomodoroReset: "Reset",
        pomodoroSettingsTitle: "Ustawienia",
        pomodoroWorkLabel: "Czas pracy (min)",
        pomodoroShortBreakLabel: "Krótka przerwa (min)",
        pomodoroLongBreakLabel: "Długa przerwa (min)",
        pomodoroSaveSettings: "Zapisz",
        pomodoroSettingsSaved: "Zapisano!",

        // --- Games ---
        ticTacToeTitle: "Gra w Kółko i Krzyżyk",
        ticTacToeTurn: ({ player }) => `Ruch gracza: ${player}`,
        ticTacToeWinner: ({ player }) => `Wygrywa gracz ${player}!`,
        ticTacToeDraw: "Remis!",
        ticTacToeRestart: "Zagraj ponownie",
        ticTacToeModePVP: "Gracz vs Gracz",
        ticTacToeModePVC: "Gracz vs Komputer",
        ticTacToeScore: "Wynik",
        ticTacToeChooseSide: "Wybierz swoją stronę:",
        ticTacToePlay: "Rozpocznij grę",
        memoryGameTitle: "Gra Pamięciowa",
        memoryGameMoves: "Ruchy",
        memoryGameTime: "Czas",
        memoryGameRestart: "Zagraj ponownie",
        memoryGameWin: ({ moves, time }) => `Gratulacje! Wygrałeś w ${moves} ruchach i czasie ${time}s!`,
        snakeGameTitle: "Gra w Węża",
        snakeGameScore: "Wynik",
        snakeGameHighScore: "Najlepszy wynik",
        snakeGameOver: "Koniec gry!",
        snakeGameRestart: "Zagraj ponownie",
        snakeGameStartMsg: "Naciśnij klawisz lub przesuń palcem, aby rozpocząć",
        snakeGameControls: "Sterowanie: Klawisze strzałek lub WSAD. Pauza: Spacja.",
        
        // --- API Errors ---
        errorApiGeneric: "Wystąpił błąd. Spróbuj ponownie później.",
    },
    // English translations
    en: {
        // --- Global & Navigation ---
        siteTitle: "SPA Template",
        navAbout: "About Me",
        navProjects: "Projects",
        navContact: "Contact",
        backToProjects: "‹ Back to projects",
        loading: "Loading...",
        confirmYes: "Yes",
        confirmNo: "Cancel",

        // --- 'About Me' Page (Example Content) ---
        aboutTitle: "About Me",
        aboutSubtitle: "Web Creator & Application Developer",
        aboutContent: "Welcome to my digital portfolio, built with this template! I specialize in building modern and interactive web solutions.",
        aboutSkillsTitle: "My Main Technologies",
        aboutCtaProjects: "See my projects",
        aboutCtaCv: "Download CV",
        timelineTitle: "My Experience & Education",
        // EN: Example timeline entry. Add your own entries here.
        // PL: Przykładowy wpis na osi czasu. Dodaj tutaj własne wpisy.
        timelineWork1Title: "Job Title",
        timelineWork1Place: "Company Name",
        timelineWork1Date: "Month YYYY - Present",
        timelineWork1Desc: "Description of responsibilities and achievements in this role.",
        timelineEdu1Title: "Degree/Certificate",
        timelineEdu1Place: "University/Platform Name",
        timelineEdu1Date: "Month YYYY - Month YYYY",
        timelineEdu1Desc: "Description of the field of study, specialization, or completed course.",

        // --- 'Projects' Page ---
        projectsTitle: "My Projects",
        projectsSubtitle: "Below are example applications. Click on a card to try them out.",
        projectsCategoryAll: "All",
        projectsCategoryTools: "Tools",
        projectsCategoryCreative: "Creative",
        projectsCategoryGames: "Games",

        // --- Project Cards (Examples) ---
        todoCardTitle: "To-Do List App",
        todoCardDesc: "An advanced To-Do application with filtering, editing, and local storage.",
        pomodoroTimerCardTitle: "Pomodoro Timer",
        pomodoroTimerCardDesc: "A simple and customizable timer to manage work and breaks.",
        markdownEditorCardTitle: "Markdown Editor",
        markdownEditorCardDesc: "A simple text editor with a live preview of Markdown formatted text.",
        snakeGameCardTitle: "Snake Game",
        snakeGameCardDesc: "A classic arcade snake game, created using HTML Canvas.",
        ticTacToeCardTitle: "Tic-Tac-Toe Game",
        ticTacToeCardDesc: "A classic logic game with a player vs. computer mode.",
        memoryGameCardTitle: "Memory Game",
        memoryGameCardDesc: "A classic card matching game with a move and time counter.",
        
        // --- 'Contact' Page ---
        contactTitle: "Contact",
        contactContent: "Have a question or a project proposal? I'd love to hear from you. Use the form below.",
        contactFormTitle: "Send me a message",
        formName: "Name",
        formEmail: "Email",
        formMessage: "Message",
        formSend: "Send",
        formSuccess: "Thank you for your message! I will get back to you shortly.",
        formErrorEmpty: "This field is required.",
        formErrorEmail: "Please enter a valid email address.",

        // --- To-Do App ---
        todoTitle: "To-Do List",
        todoPlaceholder: "What needs to be done?",
        todoAddBtn: "Add",
        // EN: Dynamic translation with pluralization for English.
        // PL: Dynamiczne tłumaczenie z obsługą liczby mnogiej dla języka angielskiego.
        todoCounter: ({ count }) => `${count} ${count === 1 ? 'item' : 'items'} left`,
        todoFilterAll: "All",
        todoFilterActive: "Active",
        todoFilterCompleted: "Completed",
        todoClearCompleted: "Clear completed",
        todoConfirmClear: ({ count }) => `Are you sure you want to delete ${count} completed tasks?`,

        // --- Markdown Editor ---
        markdownEditorTitle: "Markdown Editor",
        markdownEditorSubtitle: "Enter text on the left to see a live preview on the right. Now with a spell check option!",
        markdownSpellcheckEnable: "Check spelling",
        markdownSpellcheckDisable: "Hide errors",

        // --- Pomodoro Timer ---
        pomodoroTimerTitle: "Pomodoro Timer",
        pomodoroModeWork: "Work",
        pomodoroModeShortBreak: "Short Break",
        pomodoroModeLongBreak: "Long Break",
        pomodoroStart: "Start",
        pomodoroPause: "Pause",
        pomodoroReset: "Reset",
        pomodoroSettingsTitle: "Settings",
        pomodoroWorkLabel: "Work time (min)",
        pomodoroShortBreakLabel: "Short break (min)",
        pomodoroLongBreakLabel: "Long break (min)",
        pomodoroSaveSettings: "Save",
        pomodoroSettingsSaved: "Saved!",

        // --- Games ---
        ticTacToeTitle: "Tic-Tac-Toe",
        ticTacToeTurn: ({ player }) => `Player ${player}'s turn`,
        ticTacToeWinner: ({ player }) => `Player ${player} wins!`,
        ticTacToeDraw: "It's a draw!",
        ticTacToeRestart: "Play Again",
        ticTacToeModePVP: "Player vs Player",
        ticTacToeModePVC: "Player vs Computer",
        ticTacToeScore: "Score",
        ticTacToeChooseSide: "Choose your side:",
        ticTacToePlay: "Start Game",
        memoryGameTitle: "Memory Game",
        memoryGameMoves: "Moves",
        memoryGameTime: "Time",
        memoryGameRestart: "Play Again",
        memoryGameWin: ({ moves, time }) => `Congratulations! You won in ${moves} moves and ${time}s!`,
        snakeGameTitle: "Snake Game",
        snakeGameScore: "Score",
        snakeGameHighScore: "High Score",
        snakeGameOver: "Game Over!",
        snakeGameRestart: "Play Again",
        snakeGameStartMsg: "Press any key or swipe to start",
        snakeGameControls: "Controls: Arrow keys or WASD. Pause: Spacebar.",

        // --- API Errors ---
        errorApiGeneric: "An error occurred. Please try again later.",
    }
};

