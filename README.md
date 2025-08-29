Read in Polish

Digital Portfolio - A Vanilla JavaScript Project

This project is a digital portfolio, created with the goal of building interactive and useful web applications from scratch. It was designed to be more than just a static page; it's a place where one can analyze the code and understand how different mechanisms work.

View Live Demo 👈 (insert your link after deployment)

🚀 What Makes This Project Special?
This portfolio is a testament to skills and a work philosophy focused on a few key aspects:

✍️ Clean Code & Solid Architecture: The entire project is built in Vanilla JavaScript to demonstrate a deep understanding of web development fundamentals. The application runs as a SPA (Single Page Application), ensuring smooth and fast transitions, and its modular structure makes adding new projects simple and enjoyable.

⚡ Performance First: Thanks to Lazy Loading, the application starts up instantly by loading only the necessary code. The rest is fetched in the background when needed.

🌍 Accessibility for Everyone: The site is fully accessible (a11y) for users with screen readers and fully responsive (RWD), regardless of the device.

🔒 Security & Modern Practices: Sensitive data, like API keys, are protected on the server-side using Serverless Functions (Netlify Functions). The core business logic is covered by Unit Tests (Vitest), which ensures that everything works as expected.

🛠️ Tech Stack
The following tools and technologies were used in this project:

Frontend:

HTML5
CSS3 (Variables, Flexbox, Grid)
Vanilla JavaScript (ES6+ Modules, Async/Await)

Backend (Serverless):

Netlify Functions (Node.js)

Tools & Libraries:

Vitest: For unit testing
Marked.js: For Markdown parsing
Formspree: For contact form handling

External APIs:

OpenWeatherMap API
Frankfurter.app API (currency rates)
Google Gemini AI API

📂 Project Structure
The folder structure was designed for clarity and scalability:

/
├── netlify/
│   └── functions/        # Serverless Functions (backend)
│       ├── weather.js
│       └── gemini.js
├── modules/              # JS and CSS modules for each app
├── pages/                # HTML templates for subpages
├── index.html            # Main HTML file
├── app.js                # Main script (router/controller)
├── style.css             # Main stylesheet
├── package.json          # Dev dependencies (for testing)
└── README.md             # This file

⚙️ Running Locally
To run the project locally:

Clone the repository:

git clone https://github.com/[YOUR-USERNAME]/[REPO-NAME].git
cd [REPO-NAME]

Create a .env file:
In the root directory, create a file named .env and paste your API keys into it, using the example below:

WEATHER_API_KEY=your_weather_api_key
GEMINI_API_KEY=your_gemini_api_key

Note: To fully use the functions locally, you'll need the Netlify CLI. Without it, the weather and gemini functions won't work locally, but the rest of the app will.

Open index.html:
The easiest way to run the project is by using the Live Server extension in Visual Studio Code or by opening the index.html file directly in your browser.

✅ Running Tests
To run the unit tests:

Install dev dependencies:

npm install

Run the tests:

npm test

Vitest will automatically find and run all tests in the project.