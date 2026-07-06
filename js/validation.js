/* ==========================================================================
   Global Spice Restaurant - Shared Input Validation Rules
   ========================================================================== */

/**
 * Validates whether an email format is correct
 * @param {string} email
 * @returns {boolean}
 */
function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
}

/**
 * Validates standard international phone numbers (lengths 7 to 15, allows optional + prefix)
 * @param {string} phone
 * @returns {boolean}
 */
function validatePhone(phone) {
    const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
    return phoneRegex.test(phone.trim());
}

/**
 * Validates standard text names (letters, spaces, dots, hyphens; min length 2)
 * @param {string} name
 * @returns {boolean}
 */
function validateName(name) {
    const nameRegex = /^[a-zA-Z\s.\-']{2,50}$/;
    return nameRegex.test(name.trim());
}

/**
 * Sanitizes input strings to prevent basic HTML injection
 * @param {string} string
 * @returns {string}
 */
function sanitizeInput(string) {
    const tempElement = document.createElement('div');
    tempElement.textContent = string;
    return tempElement.innerHTML;
}

// Make functions available globally
if (typeof window !== 'undefined') {
    window.validateEmail = validateEmail;
    window.validatePhone = validatePhone;
    window.validateName = validateName;
    window.sanitizeInput = sanitizeInput;
}
