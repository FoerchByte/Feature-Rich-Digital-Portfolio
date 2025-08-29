Przeczytaj w języku angielskim

Cyfrowe Portfolio - Projekt w Czystym JavaScript

Ten projekt to cyfrowe portfolio, które powstało z myślą o tworzeniu interaktywnych i użytecznych aplikacji webowych od podstaw. Zostało zaprojektowane jako coś więcej niż statyczna wizytówka; to miejsce, gdzie można przeanalizować kod i zrozumieć, jak działają różne mechanizmy.

Zobacz wersję na żywo 👈 (wstaw tutaj swój link po wdrożeniu)

🚀 Kluczowe Aspekty Projektu
Ten projekt jest świadectwem umiejętności i filozofii pracy skupionej na kilku kluczowych aspektach:

✍️ Czysty kod i solidna architektura: Całość zbudowana w czystym JavaScript (Vanilla JS), aby pokazać głębokie zrozumienie fundamentów web developmentu. Aplikacja działa jako SPA (Single Page Application), co zapewnia płynne i szybkie przejścia, a jej modularna budowa sprawia, że dodawanie nowych projektów jest proste i przyjemne.

⚡ Wydajność na pierwszym miejscu: Dzięki Lazy Loading aplikacja startuje błyskawicznie, pobierając tylko niezbędny kod. Reszta jest dociągana w tle, gdy jest potrzebna.

🌍 Dostępność dla każdego: Strona jest w pełni dostępna (a11y) dla osób korzystających z czytników ekranu oraz w pełni responsywna (RWD), niezależnie od urządzenia.

🔒 Bezpieczeństwo i nowoczesność: Wrażliwe dane, jak klucze API, są chronione po stronie serwera dzięki funkcjom bezserwerowym (Netlify Functions). Kluczowa logika jest natomiast objęta testami jednostkowymi (Vitest), co daje pewność, że wszystko działa jak należy.

🛠️ Stos Technologiczny
Podczas pracy nad tym projektem wykorzystano następujące narzędzia i technologie:

Frontend:

HTML5
CSS3 (zmienne, Flexbox, Grid)
Czysty JavaScript (ES6+ Modules, Async/Await)

Backend (Serverless):

Netlify Functions (Node.js)

Narzędzia i Biblioteki:

Vitest: Do testów jednostkowych
Marked.js: Do parsowania Markdown
Formspree: Do obsługi formularzy kontaktowych

API Zewnętrzne:

OpenWeatherMap API
Frankfurter.app API (kursy walut)
Google Gemini AI API

📂 Struktura Projektu
Struktura folderów została zaprojektowana z myślą o przejrzystości i skalowalności:

/
├── netlify/
│   └── functions/        # Funkcje serverless (backend)
│       ├── weather.js
│       └── gemini.js
├── modules/              # Moduły JS i CSS dla poszczególnych aplikacji
├── pages/                # Szablony HTML dla podstron
├── index.html            # Główny plik HTML
├── app.js                # Główny skrypt (router/kontroler)
├── style.css             # Główne style
├── package.json          # Zależności deweloperskie (dla testów)
└── README.md             # Ten plik

⚙️ Uruchomienie Lokalne
Aby uruchomić projekt lokalnie:

Sklonuj repozytorium:

git clone https://github.com/[TWOJA-NAZWA-UŻYTKOWNIKA]/[NAZWA-REPOZYTORIUM].git
cd [NAZWA-REPOZYTORIUM]

Stwórz plik .env:
W głównym folderze projektu stwórz plik o nazwie .env i wklej do niego klucze API, wzorując się na poniższym przykładzie:

WEATHER_API_KEY=twoj_klucz_do_pogody
GEMINI_API_KEY=twoj_klucz_do_gemini

Uwaga: Do pełnego korzystania z funkcji lokalnie potrzebny jest Netlify CLI. Bez tego funkcje weather i gemini nie będą działać, ale reszta aplikacji tak.

Otwórz index.html:
Najprostszym sposobem na uruchomienie jest użycie rozszerzenia Live Server w Visual Studio Code lub otwarcie pliku index.html bezpośrednio w przeglądarce.

✅ Uruchamianie Testów
Aby uruchomić testy jednostkowe:

Zainstaluj zależności deweloperskie:

npm install

Uruchom testy:

npm test

Vitest automatycznie znajdzie i uruchomi wszystkie testy w projekcie.