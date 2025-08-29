// ---
// EN: This serverless function is your personal writing assistant.
//     It takes raw, draft text (like a rough email) and uses the power of
//     artificial intelligence to transform it into a professional and polite message.
//
// PL: Ta funkcja serwerowa to Twój osobisty asystent pisania.
//     Przyjmuje surowy, roboczy tekst (jak brudnopis e-maila) i korzysta z potęgi
//     sztucznej inteligencji, aby przekształcić go w profesjonalną i uprzejmą wiadomość.
//
// ---

exports.handler = async function (event, context) {
    // EN: We start by checking if the request is a POST.
    //     This secures the function against improper use.
    // PL: Zaczynamy od sprawdzenia, czy żądanie jest typu POST.
    //     To zabezpiecza funkcję przed niewłaściwym użyciem.
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const apiKey = process.env.GEMINI_API_KEY;
        // EN: Just like with the weather function, we ensure the API key is available.
        // PL: Podobnie jak w przypadku pogody, upewniamy się, że klucz API jest dostępny.
        if (!apiKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ message: 'Gemini API key is not configured on the server.' }),
            };
        }
        
        // EN: We define the AI model we want to use, then construct the API address.
        // PL: Określamy model AI, którego chcemy użyć, a następnie budujemy adres API.
        const modelName = 'gemini-1.5-flash-latest';
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
        
        // EN: From the request body, we extract the text to be improved.
        // PL: Z ciała żądania wyciągamy tekst do ulepszenia.
        const { prompt } = JSON.parse(event.body);

        // EN: If there's no text, we return an error because the AI has nothing to work on.
        // PL: Jeśli brakuje tekstu, zwracamy błąd, bo AI nie ma na czym pracować.
        if (!prompt) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Prompt is required' }) };
        }

        // EN: We create a "package" with the text and instructions for the AI.
        //     The AI knows it needs to act as a "professional communication assistant."
        // PL: Tworzymy "paczkę" z tekstem i instrukcjami dla AI.
        //     AI wie, że ma działać jako "profesjonalny asystent do spraw komunikacji".
        const requestBody = {
            contents: [{
                parts: [{
                    text: `Jesteś profesjonalnym asystentem do spraw komunikacji. Twoim zadaniem jest ulepszenie poniższego, roboczego e-maila. Zachowaj jego główny sens, ale nadaj mu bardziej profesjonalny, uprzejmy i klarowny ton. Nie dodawaj tematu ani podpisu, skup się tylko na treści. Oto robocza wersja: "${prompt}"`
                }]
            }]
        };

        // EN: We send the request to the API. The AI starts working.
        // PL: Wysyłamy żądanie do API. AI zaczyna pracować.
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        const data = await response.json();
        
        // EN: We check if the API response is correct.
        // PL: Sprawdzamy, czy odpowiedź z API jest poprawna.
        if (!response.ok) {
            console.error('Gemini API Error:', data);
            return { statusCode: response.status, body: JSON.stringify(data) };
        }
        
        // EN: We extract the final, improved text from the AI's response.
        // PL: Wyciągamy finalny, poprawiony tekst z odpowiedzi AI.
        const improvedText = data.candidates[0].content.parts[0].text;

        // EN: And finally, we return the finished, improved text to the application.
        // PL: I w końcu zwracamy gotowy, ulepszony tekst do aplikacji.
        return {
            statusCode: 200,
            body: JSON.stringify({ improvedText }),
        };

    } catch (error) {
        // EN: In case of an unexpected error, we catch it and report that something went wrong.
        // PL: W razie błędu, łapiemy go i informujemy, że coś poszło nie tak.
        console.error('Serverless function error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to process request' }),
        };
    }
};
