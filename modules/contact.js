/**
 * EN: Logic for the Contact page, including form validation and submission.
 * PL: Logika dla strony Kontakt, zawierająca walidację i wysyłkę formularza.
 */

let contactT;
// EN: Endpoint for the Formspree service. Replace with your own.
// PL: Adres docelowy dla serwisu Formspree. Zastąp go własnym.
const contactFormspreeEndpoint = 'https://formspree.io/f/YOUR_FORM_ID';

/**
 * EN: Validates a single form field and displays an error message if invalid.
 * PL: Waliduje pojedyncze pole formularza i wyświetla komunikat o błędzie w razie potrzeby.
 * @param {HTMLElement} field - The input or textarea element to validate.
 * @returns {boolean} - True if the field is valid, false otherwise.
 */
function validateField(field) {
    const errorEl = field.nextElementSibling;
    let isValid = true;
    if (field.value.trim() === '') {
        errorEl.textContent = contactT('formErrorEmpty');
        field.parentElement.classList.add('error');
        isValid = false;
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        errorEl.textContent = contactT('formErrorEmail');
        field.parentElement.classList.add('error');
        isValid = false;
    } else {
        errorEl.textContent = '';
        field.parentElement.classList.remove('error');
    }
    return isValid;
}

/**
 * EN: Handles the contact form submission.
 * PL: Obsługuje wysłanie formularza kontaktowego.
 * @param {Event} e - The submit event.
 */
async function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const fields = ['name', 'email', 'message'].map(id => form.querySelector(`#${id}`));
    const isFormValid = fields.reduce((valid, field) => validateField(field) && valid, true);

    if (!isFormValid) return;

    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<span class="loader"></span> ${contactT('loading')}`;
    submitBtn.disabled = true;

    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
            form.style.display = 'none';
            document.getElementById('form-success-message').classList.remove('hidden');
        } else {
            throw new Error('Network response was not ok.');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        alert(contactT('errorApiGeneric'));
    } finally {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    }
}

/**
 * EN: Main initialization function for the Contact page.
 * PL: Główna funkcja inicjalizująca dla strony Kontakt.
 */
export function initializeContactPage(dependencies) {
    contactT = dependencies.t;
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return [];

    contactForm.action = contactFormspreeEndpoint;
    contactForm.method = 'POST';

    const fields = ['name', 'email', 'message'].map(id => contactForm.querySelector(`#${id}`));
    fields.forEach(field => {
        field.addEventListener('blur', () => validateField(field));
    });

    contactForm.addEventListener('submit', handleFormSubmit);

    return []; // EN: No interval-based cleanups needed. / PL: Nie są potrzebne funkcje czyszczące oparte na interwałach.
}

