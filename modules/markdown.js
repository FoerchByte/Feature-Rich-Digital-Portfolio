/**
 * EN: Logic for the Markdown Editor, including live preview and spellcheck toggle.
 * PL: Logika dla Edytora Markdown, zawierająca podgląd na żywo i przełącznik sprawdzania pisowni.
 */

export function initializeMarkdownEditor(dependencies) {
    const markdownInput = document.getElementById('markdown-input');
    const markdownOutput = document.getElementById('markdown-output');
    const spellcheckBtn = document.getElementById('spellcheck-toggle-btn');
    const { t } = dependencies;

    /**
     * EN: Updates the preview panel by parsing the Markdown input.
     * PL: Aktualizuje panel podglądu, parsując tekst z pola Markdown.
     */
    const updatePreview = () => {
        // EN: Uses the 'marked' library, which is loaded globally in index.html.
        // PL: Używa biblioteki 'marked', która jest ładowana globalnie w index.html.
        if (window.marked) {
            markdownOutput.innerHTML = window.marked.parse(markdownInput.value);
        }
    };
    
    /**
     * EN: Toggles the browser's native spell checking functionality.
     * PL: Włącza lub wyłącza natywną funkcję sprawdzania pisowni w przeglądarce.
     */
    const toggleSpellcheck = () => {
        const isEnabled = markdownInput.spellcheck;
        markdownInput.spellcheck = !isEnabled;
        spellcheckBtn.classList.toggle('active', !isEnabled);
        spellcheckBtn.textContent = !isEnabled ? t('markdownSpellcheckDisable') : t('markdownSpellcheckEnable');
        // EN: Refocus the textarea to see the changes immediately.
        // PL: Ustawia fokus na polu tekstowym, aby natychmiast zobaczyć zmiany.
        markdownInput.focus();
    };

    // --- Event Listeners ---
    markdownInput.addEventListener('input', updatePreview);
    spellcheckBtn.addEventListener('click', toggleSpellcheck);
    
    // EN: Initial render on page load.
    // PL: Wstępne renderowanie przy załadowaniu strony.
    updatePreview();

    return []; // EN: No interval-based cleanups needed. / PL: Nie są potrzebne funkcje czyszczące oparte na interwałach.
}

