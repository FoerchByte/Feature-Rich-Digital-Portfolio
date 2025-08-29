/**
 * @file app.js
 * @description Main application script (controller/router). Manages navigation, global state, and delegates logic to modules. This version uses the History API for clean URLs (no hash).
 * @version 2.0.0
 * @author Your Name
 */

/**
 * @file app.js
 * @description Główny skrypt aplikacji (kontroler/router). Zarządza nawigacją, stanem globalnym i deleguje logikę do modułów. Ta wersja używa History API do obsługi "czystych" URL-i (bez znaku #).
 * @version 2.0.0
 * @author Twoje Imię
 */

// --- IMPORTS ---
import { translations } from './modules/translations.js';

// --- PROJECT DATA ---
// EN: An array of objects defining the projects to be displayed on the projects page.
//     Each object should have:
//     - id: Corresponds to the HTML file name in `/pages` and the JS module name in `/modules`.
//     - category: Used for filtering projects.
//     - cardTitleKey & cardDescKey: Keys for translations from `translations.js`.
// PL: Tablica obiektów definiująca projekty do wyświetlenia na stronie projektów.
//     Każdy obiekt powinien zawierać:
//     - id: Nazwa odpowiadająca plikowi HTML w `/pages` oraz modułowi JS w `/modules`.
//     - category: Używana do filtrowania projektów.
//     - cardTitleKey & cardDescKey: Klucze do tłumaczeń z pliku `translations.js`.
const projectsData = [
    { id: 'todo', category: 'tools', cardTitleKey: 'todoCardTitle', cardDescKey: 'todoCardDesc' },
    { id: 'pomodoro-timer', category: 'tools', cardTitleKey: 'pomodoroTimerCardTitle', cardDescKey: 'pomodoroTimerCardDesc' },
    { id: 'markdown-editor', category: 'creative', cardTitleKey: 'markdownEditorCardTitle', cardDescKey: 'markdownEditorCardDesc' },
    { id: 'snake-game', category: 'games', cardTitleKey: 'snakeGameCardTitle', cardDescKey: 'snakeGameCardDesc' },
    { id: 'tic-tac-toe', category: 'games', cardTitleKey: 'ticTacToeCardTitle', cardDescKey: 'ticTacToeCardDesc' },
    { id: 'memory-game', category: 'games', cardTitleKey: 'memoryGameCardTitle', cardDescKey: 'memoryGameCardDesc' },
].sort((a, b) => {
    const order = { 'specialist': 1, 'tools': 2, 'creative': 3, 'games': 4 };
    return order[a.category] - order[b.category];
});

// --- GLOBAL STATE VARIABLES ---
// EN: These variables hold the global state of the application, such as current language and theme.
// PL: Te zmienne przechowują globalny stan aplikacji, taki jak aktualny język i motyw.
let currentLang = localStorage.getItem('lang') || 'pl';
let currentTheme = localStorage.getItem('theme') || 'light';
let currentProjectFilter = 'all';
let activeCleanups = []; // Stores cleanup functions from the active module. / Przechowuje funkcje czyszczące z aktywnego modułu.
let activeStyleId = null; // Stores the ID of the currently loaded module-specific stylesheet. / Przechowuje ID aktualnie załadowanego arkusza stylów dla modułu.

// --- HELPER FUNCTIONS ---

/**
 * @function t
 * @description Retrieves a translation string for the given key based on the current language.
 * @param {string} key - The key of the translation string.
 * @param {object} [args] - Optional arguments for dynamic translations.
 * @returns {string} The translated string.
 */
/**
 * @function t
 * @description Pobiera tłumaczenie dla danego klucza w oparciu o aktualny język.
 * @param {string} key - Klucz tłumaczenia.
 * @param {object} [args] - Opcjonalne argumenty dla dynamicznych tłumaczeń.
 * @returns {string} Przetłumaczony tekst.
 */
const t = (key, args) => {
    const translation = translations[currentLang][key];
    return typeof translation === 'function' ? translation(args) : translation || key;
}

/**
 * @function showConfirmationModal
 * @description Displays a confirmation modal dialog.
 * @param {string} message - The message to display in the modal.
 * @param {Function} onConfirm - The callback function to execute upon confirmation.
 */
/**
 * @function showConfirmationModal
 * @description Wyświetla modal z prośbą o potwierdzenie.
 * @param {string} message - Wiadomość do wyświetlenia w modalu.
 * @param {Function} onConfirm - Funkcja zwrotna do wykonania po potwierdzeniu.
 */
const showConfirmationModal = (message, onConfirm) => {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
        <div class="modal-content">
            <p>${message}</p>
            <div class="modal-buttons">
                <button class="cancel-btn">${t('confirmNo')}</button>
                <button class="confirm-btn">${t('confirmYes')}</button>
            </div>
        </div>`;
    
    const removeModal = () => modalOverlay.remove();
    modalOverlay.querySelector('.confirm-btn').addEventListener('click', () => { onConfirm(); removeModal(); });
    modalOverlay.querySelector('.cancel-btn').addEventListener('click', removeModal);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) removeModal(); });
    document.body.appendChild(modalOverlay);
}

/**
 * @function fetchAndRenderTemplate
 * @description Fetches an HTML template, replaces translation placeholders, and returns the HTML string.
 * @param {string} route - The name of the template file (without extension).
 * @returns {Promise<string>} A promise that resolves to the processed HTML string.
 */
/**
 * @function fetchAndRenderTemplate
 * @description Pobiera szablon HTML, zamienia symbole na tłumaczenia i zwraca gotowy HTML.
 * @param {string} route - Nazwa pliku szablonu (bez rozszerzenia).
 * @returns {Promise<string>} Obietnica, która zwraca przetworzony HTML.
 */
async function fetchAndRenderTemplate(route) {
    try {
        const response = await fetch(`./pages/${route}.html`);
        if (!response.ok) throw new Error(`Cannot load template: ${route}.html`);
        let html = await response.text();
        // EN: Replace all occurrences of {{key}} with the corresponding translation.
        // PL: Zamienia wszystkie wystąpienia {{klucz}} na odpowiadające im tłumaczenie.
        html = html.replace(/\{\{([^}]+)\}\}/g, (match, key) => t(key.trim()));
        return html;
    } catch (error) {
        console.error("Template loading error:", error);
        return `<h2>Error 404</h2><p>Failed to load page content.</p>`;
    }
}

/**
 * @function setTheme
 * @description Applies the selected theme (light/dark) to the application.
 * @param {string} theme - The theme to set ('light' or 'dark').
 */
/**
 * @function setTheme
 * @description Aplikuje wybrany motyw (jasny/ciemny) do aplikacji.
 * @param {string} theme - Motyw do ustawienia ('light' lub 'dark').
 */
function setTheme(theme) {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    localStorage.setItem('theme', theme);
    currentTheme = theme;
}

/**
 * @function renderProjects
 * @description Renders the project cards into the grid based on the selected filter.
 * @param {string} [filter='all'] - The category to filter by.
 */
/**
 * @function renderProjects
 * @description Renderuje karty projektów w siatce na podstawie wybranego filtra.
 * @param {string} [filter='all'] - Kategoria do filtrowania.
 */
function renderProjects(filter = 'all') {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;
    const filteredProjects = projectsData.filter(p => filter === 'all' || p.category === filter);
    // EN: Project card links must use the full path for the router.
    // PL: Linki w kartach projektów muszą używać pełnej ścieżki dla routera.
    projectsGrid.innerHTML = filteredProjects.map(project => `
        <a href="/${project.id}" class="project-card">
            <h3>${t(project.cardTitleKey)}</h3>
            <p>${t(project.cardDescKey)}</p>
        </a>`).join('');
}

/**
 * @function loadStyle
 * @description Dynamically loads a CSS file into the document's head.
 * @param {string} path - The path to the CSS file.
 */
/**
 * @function loadStyle
 * @description Dynamicznie ładuje plik CSS do sekcji <head> dokumentu.
 * @param {string} path - Ścieżka do pliku CSS.
 */
function loadStyle(path) {
    const styleId = `style-${path.split('/').pop().split('.')[0]}`;
    if (document.getElementById(styleId)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = path;
    link.id = styleId;
    document.head.appendChild(link);
    activeStyleId = styleId;
}

/**
 * @function unloadStyle
 * @description Removes a dynamically loaded CSS file from the document's head.
 * @param {string} id - The ID of the stylesheet to remove.
 */
/**
 * @function unloadStyle
 * @description Usuwa dynamicznie załadowany plik CSS z sekcji <head> dokumentu.
 * @param {string} id - ID arkusza stylów do usunięcia.
 */
function unloadStyle(id) {
    if (!id) return;
    const link = document.getElementById(id);
    if (link) link.remove();
}

/**
 * @function renderStaticContent
 * @description Updates all static text content on the page based on the current language.
 */
/**
 * @function renderStaticContent
 * @description Aktualizuje wszystkie statyczne teksty na stronie na podstawie bieżącego języka.
 */
function renderStaticContent() {
    document.documentElement.lang = currentLang;
    document.querySelector('#site-title a').textContent = t('siteTitle');
    document.querySelectorAll('#main-nav a')[0].textContent = t('navAbout');
    document.querySelectorAll('#main-nav a')[1].textContent = t('navProjects');
    document.querySelectorAll('#main-nav a')[2].textContent = t('navContact');
    document.querySelectorAll('#lang-switcher button').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === currentLang));
}

// --- ROUTER & CONTENT RENDERING ---

/**
 * @function getRouteFromPathname
 * @description Extracts the route name from the current URL's pathname.
 * @returns {string} The name of the template file to load.
 */
/**
 * @function getRouteFromPathname
 * @description Wyciąga nazwę ścieżki (route) z aktualnego `pathname` w URL-u.
 * @returns {string} Nazwa pliku szablonu do wczytania.
 */
function getRouteFromPathname() {
    const path = window.location.pathname;
    // EN: If path is '/', return 'about' as the default page. Otherwise, remove the leading '/'.
    // PL: Jeśli ścieżka to '/', zwracamy 'about' jako stronę domyślną. W przeciwnym razie usuwamy wiodący '/'.
    return path === '/' ? 'about' : path.substring(1);
}

/**
 * @function renderContent
 * @description The main rendering function. It handles view transitions, cleans up old content, and loads new content.
 * @param {boolean} [isInitialLoad=false] - A flag to prevent fade-out animation on the initial page load.
 */
/**
 * @function renderContent
 * @description Główna funkcja renderująca. Obsługuje przejścia, czyści starą zawartość i ładuje nową.
 * @param {boolean} [isInitialLoad=false] - Flaga zapobiegająca animacji wyjścia przy pierwszym ładowaniu strony.
 */
async function renderContent(isInitialLoad = false) {
    const contentContainer = document.getElementById('app-content');
    const route = getRouteFromPathname();

    // EN: Fade out the content, unless it's the initial page load.
    // PL: Wygaszanie zawartości, chyba że jest to pierwsze ładowanie strony.
    if (!isInitialLoad) {
        contentContainer.classList.remove('fade-in');
        contentContainer.classList.add('fade-out');
        await new Promise(resolve => setTimeout(resolve, 300));
    }

    // EN: Cleanup: remove old styles and execute cleanup functions from the previous module.
    // PL: Czyszczenie: usuń stare style i wykonaj funkcje czyszczące z poprzedniego modułu.
    unloadStyle(activeStyleId);
    activeStyleId = null;
    activeCleanups.forEach(cleanup => cleanup());
    activeCleanups = [];

    // EN: Load new content, styles, and attach event listeners for the new module.
    // PL: Załaduj nową treść, style i podepnij nasłuchiwacze zdarzeń dla nowego modułu.
    contentContainer.innerHTML = await fetchAndRenderTemplate(route);
    loadModuleStyle(route);
    updateActiveNavLink(route);
    await attachEventListeners(route);

    // EN: Fade in the new content.
    // PL: Wprowadź animacją nową treść.
    contentContainer.classList.remove('fade-out');
    contentContainer.classList.add('fade-in');
}

/**
 * @function loadModuleStyle
 * @description Determines and loads the appropriate CSS file for the current route.
 * @param {string} route - The current route name.
 */
/**
 * @function loadModuleStyle
 * @description Określa i ładuje odpowiedni plik CSS dla bieżącej ścieżki.
 * @param {string} route - Nazwa bieżącej ścieżki.
 */
function loadModuleStyle(route) {
    const projectRoutes = projectsData.map(p => p.id);
    let styleToLoad = null;

    if (projectRoutes.includes(route)) {
        // EN: Example of shared styles: 'statutory-interest-calculator' uses styles from 'tax-arrears-calculator'.
        // PL: Przykład współdzielonych stylów: 'statutory-interest-calculator' używa stylów z 'tax-arrears-calculator'.
        if (route === 'statutory-interest-calculator') {
            styleToLoad = 'tax-arrears-calculator';
        } else {
            styleToLoad = route;
        }
    } else if (route === 'about') {
        styleToLoad = 'timeline';
    } else if (route === 'contact') {
        styleToLoad = 'contact';
    }

    if (styleToLoad) {
        loadStyle(`./modules/${styleToLoad}.css`);
    }
}

/**
 * @function initializeAboutPage
 * @description Initializes event listeners for the 'About' page.
 * @returns {Array} An array of cleanup functions (empty in this case).
 */
/**
 * @function initializeAboutPage
 * @description Inicjalizuje nasłuchiwacze zdarzeń dla strony 'O mnie'.
 * @returns {Array} Tablica funkcji czyszczących (w tym przypadku pusta).
 */
function initializeAboutPage() {
    const collapsibleSection = document.querySelector('.timeline-section.collapsible');
    if (collapsibleSection) {
        const header = collapsibleSection.querySelector('.collapsible-header');
        header.addEventListener('click', () => collapsibleSection.classList.toggle('active'));
    }
    document.querySelectorAll('.timeline-item').forEach(item => {
        const card = item.querySelector('.timeline-card');
        card.addEventListener('click', (e) => { e.stopPropagation(); item.classList.toggle('active'); });
    });
    return [];
}

/**
 * @function attachEventListeners
 * @description Attaches event listeners for the current route by dynamically importing and running the corresponding module's initializer.
 * @param {string} route - The current route name.
 */
/**
 * @function attachEventListeners
 * @description Podpina nasłuchiwacze zdarzeń dla bieżącej ścieżki poprzez dynamiczny import i uruchomienie inicjalizatora odpowiedniego modułu.
 * @param {string} route - Nazwa bieżącej ścieżki.
 */
async function attachEventListeners(route) {
    // EN: A dependencies object passed to each module, providing access to global helpers.
    // PL: Obiekt zależności przekazywany do każdego modułu, zapewniający dostęp do globalnych pomocników.
    const dependencies = { t, showConfirmationModal };
    
    // EN: A map of routes to their corresponding module initializers.
    // PL: Mapa ścieżek do odpowiadających im inicjalizatorów modułów.
    const routeInitializers = {
        'about': () => initializeAboutPage(),
        'projects': () => {
            const filters = document.querySelector('.project-filters');
            filters.addEventListener('click', e => {
                if (e.target.tagName === 'BUTTON') {
                    currentProjectFilter = e.target.dataset.filter;
                    document.querySelectorAll('.project-filters button').forEach(btn => btn.classList.remove('active'));
                    e.target.classList.add('active');
                    renderProjects(currentProjectFilter);
                }
            });
            renderProjects(currentProjectFilter);
            return [];
        },
        // EN: Project modules are loaded dynamically on demand.
        // PL: Moduły projektów są ładowane dynamicznie na żądanie.
        'todo': async () => { const { initializeTodoApp } = await import('./modules/todo.js'); return initializeTodoApp(dependencies); },
        'markdown-editor': async () => { const { initializeMarkdownEditor } = await import('./modules/markdown.js'); return initializeMarkdownEditor(dependencies); },
        'pomodoro-timer': async () => { const { initializePomodoroTimer } = await import('./modules/pomodoro.js'); return initializePomodoroTimer(dependencies); },
        'tic-tac-toe': async () => { const { initializeTicTacToeApp } = await import('./modules/tictactoe.js'); return initializeTicTacToeApp(dependencies); },
        'memory-game': async () => { const { initializeMemoryGame } = await import('./modules/memory.js'); return initializeMemoryGame(dependencies); },
        'snake-game': async () => { const { initializeSnakeGame } = await import('./modules/snake.js'); return initializeSnakeGame(dependencies); },
        'contact': async () => { const { initializeContactPage } = await import('./modules/contact.js'); return initializeContactPage(dependencies); },
    };

    if (routeInitializers[route]) {
        // EN: Execute the initializer and store any returned cleanup functions.
        // PL: Wykonaj inicjalizator i przechowaj wszystkie zwrócone funkcje czyszczące.
        const cleanups = await routeInitializers[route]();
        if (Array.isArray(cleanups)) activeCleanups = cleanups;
    }
}

/**
 * @function updateActiveNavLink
 * @description Highlights the active link in the main navigation.
 * @param {string} activeRoute - The current active route.
 */
/**
 * @function updateActiveNavLink
 * @description Podświetla aktywny link w głównej nawigacji.
 * @param {string} activeRoute - Bieżąca aktywna ścieżka.
 */
function updateActiveNavLink(activeRoute) {
    const projectRoutes = projectsData.map(p => p.id);
    document.querySelectorAll('.main-nav a, .project-card').forEach(link => {
        const linkRoute = new URL(link.href).pathname.substring(1);
        link.classList.remove('nav-active');
        if (linkRoute === activeRoute || (linkRoute === 'projects' && projectRoutes.includes(activeRoute))) {
            link.classList.add('nav-active');
        }
    });
}

/**
 * @function navigate
 * @description A custom navigation function that uses the History API to change the URL without a page reload.
 * @param {string} path - The path to navigate to (e.g., '/projects').
 */
/**
 * @function navigate
 * @description Niestandardowa funkcja nawigacyjna, która używa History API do zmiany URL-a bez przeładowania strony.
 * @param {string} path - Ścieżka, na którą nawigujemy (np. '/projects').
 */
function navigate(path) {
    // EN: Change the URL in the address bar without reloading the page.
    // PL: Zmień URL w pasku adresu bez przeładowania strony.
    window.history.pushState({}, '', path);
    // EN: Manually trigger the rendering of new content.
    // PL: Ręcznie wywołaj renderowanie nowej treści.
    renderContent();
}

// --- APP INITIALIZATION ---

/**
 * @function initializeApp
 * @description The main function that initializes the entire application.
 */
/**
 * @function initializeApp
 * @description Główna funkcja, która inicjalizuje całą aplikację.
 */
function initializeApp() {
    // EN: Initialize theme and language based on user preferences or saved settings.
    // PL: Inicjalizuj motyw i język na podstawie preferencji użytkownika lub zapisanych ustawień.
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
    document.getElementById('theme-toggle').addEventListener('click', () => setTheme(currentTheme === 'light' ? 'dark' : 'light'));
    
    document.getElementById('lang-switcher').addEventListener('click', e => {
        if (e.target.tagName === 'BUTTON') {
            const lang = e.target.dataset.lang;
            if (lang !== currentLang) {
                currentLang = lang;
                localStorage.setItem('lang', lang);
                renderStaticContent();
                renderContent();
            }
        }
    });

    // --- NAVIGATION LOGIC (History API) ---

    // EN: 1. Listen for the 'popstate' event (browser's back/forward buttons).
    // PL: 1. Nasłuchuj na zdarzenie 'popstate' (przyciski wstecz/dalej w przeglądarce).
    window.addEventListener('popstate', () => renderContent());

    // EN: 2. Intercept clicks on local links to prevent page reloads.
    // PL: 2. Przechwytuj kliknięcia w lokalne linki, aby zapobiec przeładowaniu strony.
    document.addEventListener('click', e => {
        const link = e.target.closest('a');
        // EN: Check if a link was clicked, if it points to the same origin, and if it's not a download link.
        // PL: Sprawdź, czy kliknięto link, czy prowadzi on do tej samej domeny i czy nie jest to link do pobierania pliku.
        if (link && link.origin === window.location.origin && !link.hasAttribute('download')) {
            e.preventDefault(); // Prevent the default action (reload). / Zapobiegnij domyślnej akcji (przeładowaniu).
            navigate(link.pathname); // Use our custom navigation function. / Użyj naszej funkcji nawigującej.
        }
    });

    // EN: 3. Render the initial content when the application starts.
    // PL: 3. Renderuj początkową treść przy starcie aplikacji.
    renderStaticContent();
    renderContent(true); // Pass the flag indicating this is the initial load. / Przekaż flagę, że to pierwsze ładowanie.

    // --- MOBILE MENU HANDLING ---
    // EN: Logic for toggling the mobile navigation menu.
    // PL: Logika do przełączania mobilnego menu nawigacyjnego.
    const menuToggle = document.getElementById('menu-toggle');
    const siteHeader = document.querySelector('.site-header');
    const mainNav = document.getElementById('main-nav');
    menuToggle.addEventListener('click', () => {
        siteHeader.classList.toggle('nav-open');
        menuToggle.setAttribute('aria-expanded', siteHeader.classList.contains('nav-open'));
    });
    // EN: Close the mobile menu when a navigation link is clicked.
    // PL: Zamknij mobilne menu po kliknięciu w link nawigacyjny.
    mainNav.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            siteHeader.classList.remove('nav-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// EN: Start the application.
// PL: Uruchom aplikację.
initializeApp();
