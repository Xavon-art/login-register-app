// ============================================
// THEME TOGGLE FUNCTIONALITY
// ============================================
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
const html = document.documentElement;
const body = document.body;

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
}

function applyTheme(theme) {
    if (theme === 'light') {
        body.classList.add('lights-on');
        themeToggle.textContent = '☀️';
        themeLabel.textContent = 'Light Mode';
    } else {
        body.classList.remove('lights-on');
        themeToggle.textContent = '🌙';
        themeLabel.textContent = 'Dark Mode';
    }
    localStorage.setItem('theme', theme);
}

themeToggle.addEventListener('click', () => {
    const isLightMode = body.classList.contains('lights-on');
    applyTheme(isLightMode ? 'dark' : 'light');
});

// ============================================
// FORM TOGGLING
// ============================================
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const toggleFormLinks = document.querySelectorAll('.toggle-form-link');

toggleFormLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const formName = link.getAttribute('data-form');
        
        if (formName === 'register') {
            loginForm.classList.remove('active');
            registerForm.classList.add('active');
        } else {
            registerForm.classList.remove('active');
            loginForm.classList.add('active');
        }
        
        // Clear all error messages and inputs
        clearAllErrors();
        clearAllInputs();
    });
});

// ============================================
// FORM VALIDATION
// ============================================
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

function isValidEmail(email) {
    return emailRegex.test(email);
}

function isValidPassword(password) {
    return password.length >= 8;
}

function isStrongPassword(password) {
    return passwordRegex.test(password);
}

function showError(inputElement, errorElement, message) {
    inputElement.classList.add('error');
    errorElement.textContent = message;
}

function clearError(inputElement, errorElement) {
    inputElement.classList.remove('error');
    errorElement.textContent = '';
}

function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    document.querySelectorAll('input').forEach(el => {
        el.classList.remove('error');
    });
}

function clearAllInputs() {
    document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]').forEach(el => {
        el.value = '';
    });
    document.querySelectorAll('input[type="checkbox"]').forEach(el => {
        el.checked = false;
    });
}

// ============================================
// LOGIN FORM HANDLING
// ============================================
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const emailError = document.getElementById('loginEmailError');
    const passwordError = document.getElementById('loginPasswordError');
    
    let isValid = true;
    
    // Validate email
    if (!email) {
        showError(document.getElementById('loginEmail'), emailError, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(document.getElementById('loginEmail'), emailError, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(document.getElementById('loginEmail'), emailError);
    }
    
    // Validate password
    if (!password) {
        showError(document.getElementById('loginPassword'), passwordError, 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError(document.getElementById('loginPassword'), passwordError, 'Password must be at least 6 characters');
        isValid = false;
    } else {
        clearError(document.getElementById('loginPassword'), passwordError);
    }
    
    if (isValid) {
        handleLoginSuccess(email);
    }
});

function handleLoginSuccess(email) {
    // Simulate successful login
    const successMessage = document.getElementById('successMessage');
    const successTitle = document.getElementById('successTitle');
    const successText = document.getElementById('successText');
    
    successTitle.textContent = 'Login Successful!';
    successText.textContent = `Welcome back, ${email}!`;
    
    successMessage.classList.add('show');
    
    // Reset form after showing success
    setTimeout(() => {
        clearAllInputs();
        clearAllErrors();
        successMessage.classList.remove('show');
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
    }, 2000);
}

// ============================================
// REGISTER FORM HANDLING
// ============================================
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    const nameError = document.getElementById('registerNameError');
    const emailError = document.getElementById('registerEmailError');
    const passwordError = document.getElementById('registerPasswordError');
    const confirmError = document.getElementById('registerConfirmError');
    
    let isValid = true;
    
    // Validate name
    if (!name) {
        showError(document.getElementById('registerName'), nameError, 'Full name is required');
        isValid = false;
    } else if (name.length < 2) {
        showError(document.getElementById('registerName'), nameError, 'Name must be at least 2 characters');
        isValid = false;
    } else {
        clearError(document.getElementById('registerName'), nameError);
    }
    
    // Validate email
    if (!email) {
        showError(document.getElementById('registerEmail'), emailError, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(document.getElementById('registerEmail'), emailError, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(document.getElementById('registerEmail'), emailError);
    }
    
    // Validate password
    if (!password) {
        showError(document.getElementById('registerPassword'), passwordError, 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showError(document.getElementById('registerPassword'), passwordError, 'Password must be at least 8 characters');
        isValid = false;
    } else if (!isStrongPassword(password)) {
        showError(document.getElementById('registerPassword'), passwordError, 'Password must contain uppercase, lowercase, and numbers');
        isValid = false;
    } else {
        clearError(document.getElementById('registerPassword'), passwordError);
    }
    
    // Validate confirm password
    if (!confirmPassword) {
        showError(document.getElementById('registerConfirmPassword'), confirmError, 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError(document.getElementById('registerConfirmPassword'), confirmError, 'Passwords do not match');
        isValid = false;
    } else {
        clearError(document.getElementById('registerConfirmPassword'), confirmError);
    }
    
    // Validate terms agreement
    if (!agreeTerms) {
        document.getElementById('registerConfirmError').textContent = 'You must agree to the terms';
        isValid = false;
    }
    
    if (isValid) {
        handleRegisterSuccess(name, email);
    }
});

function handleRegisterSuccess(name, email) {
    const successMessage = document.getElementById('successMessage');
    const successTitle = document.getElementById('successTitle');
    const successText = document.getElementById('successText');
    
    successTitle.textContent = 'Welcome, ' + name + '!';
    successText.textContent = `Your account has been created successfully. You can now log in with ${email}.`;
    
    successMessage.classList.add('show');
    
    // Reset form after showing success
    setTimeout(() => {
        clearAllInputs();
        clearAllErrors();
        successMessage.classList.remove('show');
        registerForm.classList.remove('active');
        loginForm.classList.add('active');
    }, 2000);
}

// ============================================
// SUCCESS MESSAGE CLOSE BUTTON
// ============================================
document.getElementById('successClose').addEventListener('click', () => {
    document.getElementById('successMessage').classList.remove('show');
});

// ============================================
// REAL-TIME VALIDATION
// ============================================
document.getElementById('loginEmail').addEventListener('blur', function() {
    const errorEl = document.getElementById('loginEmailError');
    if (this.value && !isValidEmail(this.value)) {
        showError(this, errorEl, 'Please enter a valid email address');
    } else if (this.value) {
        clearError(this, errorEl);
    }
});

document.getElementById('registerEmail').addEventListener('blur', function() {
    const errorEl = document.getElementById('registerEmailError');
    if (this.value && !isValidEmail(this.value)) {
        showError(this, errorEl, 'Please enter a valid email address');
    } else if (this.value) {
        clearError(this, errorEl);
    }
});

document.getElementById('registerPassword').addEventListener('blur', function() {
    const errorEl = document.getElementById('registerPasswordError');
    if (this.value && !isStrongPassword(this.value)) {
        showError(this, errorEl, 'Must contain uppercase, lowercase, and numbers');
    } else if (this.value && this.value.length < 8) {
        showError(this, errorEl, 'Password must be at least 8 characters');
    } else if (this.value) {
        clearError(this, errorEl);
    }
});

document.getElementById('registerConfirmPassword').addEventListener('blur', function() {
    const password = document.getElementById('registerPassword').value;
    const errorEl = document.getElementById('registerConfirmError');
    if (this.value && password && this.value !== password) {
        showError(this, errorEl, 'Passwords do not match');
    } else if (this.value) {
        clearError(this, errorEl);
    }
});

// Clear individual input errors on focus
document.querySelectorAll('input[type="email"], input[type="password"], input[type="text"]').forEach(input => {
    input.addEventListener('focus', function() {
        this.classList.remove('error');
    });
});

// ============================================
// REMEMBER ME FUNCTIONALITY
// ============================================
document.getElementById('rememberMe').addEventListener('change', function() {
    if (this.checked) {
        localStorage.setItem('rememberMe', 'true');
    } else {
        localStorage.removeItem('rememberMe');
    }
});

// Initialize theme on page load
initializeTheme();
