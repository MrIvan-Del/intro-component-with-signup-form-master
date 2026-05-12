const form = document.getElementById('signup-form');

if (form) {
    form.addEventListener('submit', handleSubmit);
}

function handleSubmit(event) {
    event.preventDefault();

    const inputs = form.querySelectorAll('input');
    let isFormValid = true;

    inputs.forEach(input => {
        const isInputValid = validateInput(input);

        if (!isInputValid) {
            isFormValid = false;
        }
    });

    if (isFormValid) {
        form.submit();
    }
}

function validateInput(input) {
    const value = input.value.trim();

    if (!value) {
        showError(input);
        return false;
    }

    if (input.type === 'email' && !isValidEmail(value)) {
        showError(input);
        return false;
    }

    clearError(input);
    return true;
}

function showError(input) {
    const inputGroup = input.closest('.input-group') || input.parentElement;

    if (inputGroup) {
        inputGroup.classList.add('error');
    }

    input.setAttribute('aria-invalid', 'true');
}

function clearError(input) {
    const inputGroup = input.closest('.input-group') || input.parentElement;

    if (inputGroup) {
        inputGroup.classList.remove('error');
    }

    input.removeAttribute('aria-invalid');
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email.toLowerCase());
}