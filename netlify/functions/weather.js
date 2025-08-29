// ---
// EN: This serverless function acts as a secure bridge to the OpenWeatherMap API.
//     Its main purpose is to fetch weather forecasts, regardless of whether the
//     user provides a city name or GPS coordinates. This approach keeps the
//     API key hidden and secure on the server.
//
// PL: Ta funkcja serwerowa działa jak tarcza ochronna dla Twojego klucza API.
//     Jest to bezpieczny most, który pobiera prognozę pogody, niezależnie od tego,
//     czy użytkownik wpisze nazwę miasta, czy poda koordynaty geograficzne.
//
// ---

exports.handler = async function (event, context) {
    const apiKey = process.env.WEATHER_API_KEY;

    // EN: First, we check if the API key is configured on the server.
    //     This is our first line of defense; nothing will work without it.
    // PL: Na początku sprawdzamy, czy klucz API jest skonfigurowany na serwerze.
    //     To nasza pierwsza linia obrony, bez której nic nie zadziała.
    if (!apiKey) {
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Weather API key is not configured on the server.' }),
        };
    }

    const { city, lat, lon, lang } = event.queryStringParameters;

    let apiUrl;
    // EN: We decide which API endpoint to use, depending on whether the user
    //     provided a city or coordinates.
    // PL: Poniżej decydujemy, które dane są nam potrzebne i na ich podstawie
    //     budujemy odpowiedni adres URL do API OpenWeatherMap.
    if (city) {
        apiUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=${lang || 'pl'}`;
    } else if (lat && lon) {
        apiUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=${lang || 'pl'}`;
    } else {
        // EN: If there's missing data, we gracefully return an error.
        // PL: Jeśli użytkownik nic nie podał, elegancko zwracamy błąd.
        return {
            statusCode: 400,
            body: JSON.stringify({ message: 'Missing city or coordinates' }),
        };
    }

    try {
        // EN: Time for the real action! We send a request to the external API.
        // PL: Czas na prawdziwą akcję! Wysyłamy żądanie do zewnętrznego API.
        const response = await fetch(apiUrl);
        const data = await response.json();

        // EN: If something went wrong on the API side, we pass that error along.
        // PL: Jeśli coś poszło nie tak po stronie API, przekazujemy ten błąd dalej.
        if (!response.ok) {
             return {
                statusCode: parseInt(data.cod) || 500,
                body: JSON.stringify(data),
            };
        }

        // EN: Success! We return the weather data so the front-end can display it.
        // PL: Sukces! Zwracamy dane pogodowe, aby front-end mógł je wyświetlić.
        return {
            statusCode: 200,
            body: JSON.stringify(data),
        };
    } catch (error) {
        // EN: In case of an unexpected error, we log it and report the issue.
        // PL: W razie niespodziewanego błędu, logujemy go i informujemy o problemie.
        console.error("Weather function error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'An internal error occurred in the serverless function.' }),
        };
    }
};
