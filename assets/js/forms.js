// Form validation and handling
document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registrationForm');
    const contactForm = document.getElementById('contactForm');
    
    if (registrationForm) {
        initializeRegistrationForm(registrationForm);
    }
    
    if (contactForm) {
        initializeContactForm(contactForm);
    }
});

// Registration Form Validation and Handling
function initializeRegistrationForm(form) {
    const passwordInput = form.querySelector('#password');
    const confirmPasswordInput = form.querySelector('#confirmPassword');
    const termsCheckbox = form.querySelector('#termsAccept');
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Password strength indicator
    passwordInput.addEventListener('input', function() {
        validatePasswordStrength(this);
    });
    
    // Password confirmation validation
    confirmPasswordInput.addEventListener('input', function() {
        validatePasswordMatch(passwordInput, this);
    });
    
    // Terms acceptance check
    termsCheckbox.addEventListener('change', function() {
        // only enable if terms checked AND form is valid
        toggleSubmitState(form, submitButton);
    });

    // Re-check form validity on input changes to enable submit when ready
    form.querySelectorAll('input, select, textarea').forEach(el => {
        el.addEventListener('input', () => toggleSubmitState(form, submitButton));
        el.addEventListener('change', () => toggleSubmitState(form, submitButton));
    });
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateForm(this)) {
            showFormError(this, 'Please correct the errors before submitting.');
            return;
        }

        // Simulate form submission
        submitButton.classList.add('loading');
        setTimeout(() => {
            showFormSuccess(this, 'Registration successful! Please check your email for confirmation.');
            submitButton.classList.remove('loading');
            form.reset();
            // after reset, ensure submit disabled again until terms re-checked
            toggleSubmitState(form, submitButton);
        }, 1500);
    });
}

// Contact Form Validation and Handling
function initializeContactForm(form) {
    const antispamInput = form.querySelector('#antispam');
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Simple anti-spam check
    antispamInput.addEventListener('input', function() {
        const isValid = this.value.toLowerCase() === 'engineering';
        this.setCustomValidity(isValid ? '' : 'Please enter the correct word');
    });
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateForm(this)) {
            showFormError(this, 'Please correct the errors before submitting.');
            return;
        }

        // Simulate form submission
        submitButton.classList.add('loading');
        setTimeout(() => {
            showFormSuccess(this, 'Message sent successfully! We\'ll get back to you soon.');
            submitButton.classList.remove('loading');
            form.reset();
        }, 1500);
    });
}

// Toggle submit button enabled state based on validity and terms checkbox
function toggleSubmitState(form, submitButton) {
    const terms = form.querySelector('#termsAccept');
    // if there's no terms checkbox, rely only on validity
    const termsOk = terms ? terms.checked : true;
    const isValid = form.checkValidity();
    submitButton.disabled = !(isValid && termsOk);
}

// Validation Helpers
function validatePasswordStrength(input) {
    const value = input.value;
    const hasLength = value.length >= 8;
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[!@#$%^&*]/.test(value);
    
    const isStrong = hasLength && hasUpper && hasLower && hasNumber && hasSpecial;
    
    input.setCustomValidity(isStrong ? '' : 'Password must be at least 8 characters and contain uppercase, lowercase, number, and special character');
    
    updateFieldValidationUI(input);
}

function validatePasswordMatch(password, confirm) {
    const isMatch = password.value === confirm.value;
    confirm.setCustomValidity(isMatch ? '' : 'Passwords must match');
    
    updateFieldValidationUI(confirm);
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.checkValidity()) {
            isValid = false;
            updateFieldValidationUI(input);
        }
    });
    
    return isValid;
}

// UI Helpers
function updateFieldValidationUI(input) {
    const feedback = input.nextElementSibling;
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = input.validationMessage;
    }
    
    input.classList.toggle('is-invalid', !input.checkValidity());
    input.classList.toggle('is-valid', input.checkValidity() && input.value.length > 0);
}

function showFormSuccess(form, message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success mt-3';
    alert.textContent = message;
    alert.setAttribute('role', 'status');
    alert.tabIndex = -1;

    form.parentNode.insertBefore(alert, form.nextSibling);

    // focus for screen readers
    alert.focus();
    setTimeout(() => alert.remove(), 5000);
}

function showFormError(form, message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger mt-3';
    alert.textContent = message;
    alert.setAttribute('role', 'alert');
    alert.tabIndex = -1;

    form.parentNode.insertBefore(alert, form.nextSibling);

    // focus for screen readers
    alert.focus();
    setTimeout(() => alert.remove(), 5000);
}