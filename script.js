// DOM Elements
const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggleBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const copyBtn = document.getElementById('copyBtn');
const generateBtn = document.getElementById('generateBtn');
const successMessage = document.getElementById('successMessage');
const feedbackSection = document.getElementById('feedbackSection');
const feedbackText = document.getElementById('feedbackText');
const passwordInfo = document.getElementById('passwordInfo');

// Requirement elements
const requirements = {
    length: document.getElementById('req-length'),
    uppercase: document.getElementById('req-uppercase'),
    lowercase: document.getElementById('req-lowercase'),
    number: document.getElementById('req-number'),
    special: document.getElementById('req-special')
};

// Toggle Password Visibility
toggleBtn.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    toggleBtn.querySelector('.eye-icon').textContent = type === 'password' ? '👁️' : '🙈';
});

// Real-time Password Analysis
passwordInput.addEventListener('input', (e) => {
    const password = e.target.value;
    analyzePassword(password);
});

function analyzePassword(password) {
    if (password.length === 0) {
        resetUI();
        return;
    }

    // Initialize checks
    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /\d/.test(password),
        special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };

    // Update requirement indicators
    updateRequirements(checks);

    // Calculate strength
    const strength = calculateStrength(password, checks);

    // Update UI
    updateStrengthMeter(strength);
    generateFeedback(password, checks, strength);
    updatePasswordInfo(password, checks);
    copyBtn.style.display = 'block';
    passwordInfo.style.display = 'block';
}

function updateRequirements(checks) {
    for (const [key, met] of Object.entries(checks)) {
        const element = requirements[key];
        if (met) {
            element.classList.add('met');
        } else {
            element.classList.remove('met');
        }
    }
}

function calculateStrength(password, checks) {
    let score = 0;

    // Length scoring
    if (password.length >= 8) score += 15;
    if (password.length >= 12) score += 15;
    if (password.length >= 16) score += 15;

    // Character type scoring
    if (checks.uppercase) score += 15;
    if (checks.lowercase) score += 15;
    if (checks.number) score += 15;
    if (checks.special) score += 10;

    // Pattern scoring (bonus for good patterns)
    if (hasNoRepeatingChars(password)) score += 5;
    if (hasGoodCharacterDistribution(password)) score += 5;

    // Determine strength level
    if (score < 30) return 'weak';
    if (score < 50) return 'fair';
    if (score < 75) return 'good';
    return 'strong';
}

function hasNoRepeatingChars(password) {
    const chars = password.split('');
    const uniqueChars = new Set(chars);
    return uniqueChars.size / chars.length > 0.7;
}

function hasGoodCharacterDistribution(password) {
    const hasConsecutive = /(.)\1{2,}/.test(password);
    return !hasConsecutive;
}

function updateStrengthMeter(strength) {
    strengthText.textContent = strength.charAt(0).toUpperCase() + strength.slice(1);
    strengthText.className = `strength-text ${strength}`;
    
    strengthBar.className = `strength-bar ${strength}`;
}

function generateFeedback(password, checks, strength) {
    const feedback = [];

    if (!checks.length) {
        feedback.push('Use at least 8 characters for better security.');
    }
    if (!checks.uppercase) {
        feedback.push('Add uppercase letters (A-Z) to strengthen your password.');
    }
    if (!checks.lowercase) {
        feedback.push('Add lowercase letters (a-z) to strengthen your password.');
    }
    if (!checks.number) {
        feedback.push('Include numbers (0-9) to increase password complexity.');
    }
    if (!checks.special) {
        feedback.push('Add special characters (!@#$%^&*) for maximum security.');
    }
    if (password.length > 0 && /(.)\1{2,}/.test(password)) {
        feedback.push('Avoid repeating characters - they make passwords weaker.');
    }
    if (/^\d+$/.test(password)) {
        feedback.push('Avoid using only numbers - mix with letters and symbols.');
    }
    if (/^[a-z]+$/.test(password)) {
        feedback.push('Using only lowercase letters is weak - add uppercase, numbers, and symbols.');
    }

    if (feedback.length > 0) {
        feedbackText.textContent = feedback.join(' ');
        feedbackSection.style.display = 'block';
    } else {
        feedbackSection.style.display = 'none';
    }
}

function updatePasswordInfo(password, checks) {
    document.getElementById('passwordLength').textContent = password.length;
    
    let charTypes = 0;
    if (checks.uppercase) charTypes++;
    if (checks.lowercase) charTypes++;
    if (checks.number) charTypes++;
    if (checks.special) charTypes++;
    document.getElementById('charTypes').textContent = charTypes;

    // Calculate entropy
    const entropy = calculateEntropy(password);
    document.getElementById('entropy').textContent = entropy.toFixed(1);
}

function calculateEntropy(password) {
    let charsetSize = 0;
    
    if (/[a-z]/.test(password)) charsetSize += 26;
    if (/[A-Z]/.test(password)) charsetSize += 26;
    if (/\d/.test(password)) charsetSize += 10;
    if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 32;

    const entropy = password.length * Math.log2(charsetSize);
    return entropy;
}

function resetUI() {
    strengthText.textContent = 'None';
    strengthText.className = 'strength-text';
    strengthBar.className = 'strength-bar';
    feedbackSection.style.display = 'none';
    passwordInfo.style.display = 'none';
    copyBtn.style.display = 'none';

    for (const element of Object.values(requirements)) {
        element.classList.remove('met');
    }
}

// Copy Password
copyBtn.addEventListener('click', () => {
    const password = passwordInput.value;
    if (password.length > 0) {
        navigator.clipboard.writeText(password).then(() => {
            successMessage.style.display = 'block';
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 2000);
        }).catch(() => {
            alert('Failed to copy password');
        });
    }
});

// Generate Strong Password
generateBtn.addEventListener('click', () => {
    const generatedPassword = generateStrongPassword();
    passwordInput.value = generatedPassword;
    passwordInput.type = 'text';
    toggleBtn.querySelector('.eye-icon').textContent = '🙈';
    
    // Trigger analysis
    analyzePassword(generatedPassword);
    
    // Show success and copy automatically
    navigator.clipboard.writeText(generatedPassword).then(() => {
        successMessage.textContent = '✓ Strong password generated and copied!';
        successMessage.style.display = 'block';
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 2000);
    });
});

function generateStrongPassword(length = 16) {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let password = '';
    const allChars = lowercase + uppercase + numbers + special;

    // Ensure at least one character from each category
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];

    // Fill the rest randomly
    for (let i = password.length; i < length; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Shuffle the password
    password = password.split('').sort(() => Math.random() - 0.5).join('');
    return password;
}

// Initialize
resetUI();
