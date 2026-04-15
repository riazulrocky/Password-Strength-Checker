# Password Strength Checker 🔐

A modern, interactive web-based password strength checker built with vanilla HTML, CSS, and JavaScript. This tool helps users create strong, secure passwords with real-time feedback and detailed requirements.

## Features

✨ **Real-time Password Analysis**
- Instant feedback as you type
- Visual strength meter with color coding
- Character count and complexity analysis

📋 **Security Requirements Checklist**
- Minimum 8 characters
- Uppercase letters (A-Z)
- Lowercase letters (a-z)
- Numbers (0-9)
- Special characters (!@#$%^&*)
- Real-time requirement validation with visual indicators

💡 **Intelligent Feedback**
- Customized suggestions based on password weakness
- Pattern detection (repeating characters, etc.)
- Entropy calculation for security measurement
- Character type distribution analysis

🎨 **User-Friendly Interface**
- Modern, responsive design
- Toggle password visibility
- Copy password to clipboard
- Generate strong passwords automatically
- Mobile-friendly layout

📊 **Password Analytics**
- Password length display
- Character type count
- Entropy bits calculation
- Visual strength indicators (Weak, Fair, Good, Strong)

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation

1. Clone or download the repository
2. Navigate to the project folder
3. Open `index.html` in your web browser

```bash
# Simply open in browser
open index.html
# or
start index.html
```

## Usage

1. **Enter a Password**: Type or paste a password in the input field
2. **View Strength**: Check the strength meter and requirements checklist
3. **Read Feedback**: Review suggestions to improve your password
4. **Generate Password**: Click "Generate Strong Password" for an auto-generated secure password
5. **Copy Password**: Use the "Copy Password" button to copy to clipboard

## Strength Levels

| Level | Color | Score Range | Description |
|-------|-------|-------------|-------------|
| **Weak** | 🔴 Red | 0-30 | Poor security, needs improvement |
| **Fair** | 🟠 Orange | 30-50 | Acceptable but could be stronger |
| **Good** | 🔵 Blue | 50-75 | Strong password |
| **Strong** | 🟢 Green | 75-100 | Excellent security |

## Password Strength Algorithm

The strength calculation considers:
- Password length (basic, +12 chars, +16 chars)
- Character variety (uppercase, lowercase, numbers, special characters)
- Pattern analysis (no repeating sequences)
- Character distribution (avoiding consecutive same characters)
- Entropy calculation

## File Structure

```
password-strength-checker/
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # Password analysis logic
└── README.md          # This file
```

## Features Explained

### Password Visibility Toggle
Click the eye icon to show/hide your password as you type.

### Auto-Generate Passwords
- Generates 16-character passwords by default
- Guaranteed to meet all requirements
- One click to copy and use

### Entropy Calculation
Entropy (in bits) represents the theoretical password strength:
- 0-30 bits: Weak
- 30-60 bits: Fair to Good
- 60+ bits: Strong

## Browser Compatibility

✅ Chrome/Edge (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Mobile browsers

## Security Notes

- 🔒 All processing happens locally in your browser
- 🔒 No passwords are sent to any server
- 🔒 No data collection or logging
- 🔒 Safe to use for your real passwords

## Tips for Strong Passwords

1. **Use all character types**: Mix uppercase, lowercase, numbers, and symbols
2. **Make it long**: 12+ characters is ideal
3. **Avoid patterns**: Don't use common words or sequences
4. **No personal info**: Avoid birthdays, names, or easily guessable data
5. **Use unique passwords**: Don't reuse passwords across different sites
6. **Consider a passphrase**: Long phrases can be very secure

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling, gradients, and animations
- **JavaScript (Vanilla)**: Core functionality
- **No external dependencies**: Pure front-end implementation

## Responsive Design

The application is fully responsive and works great on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## Future Enhancements

Potential features for future versions:
- Password strength estimate for crack time
- Breach database checking
- Common password detection
- Keyboard layout pattern detection
- Dark mode support
- Multiple language support

## License

This project is open source and available for personal and commercial use.

## Contributing

Feel free to fork, modify, and improve this project!

## Support

For issues or suggestions, please open an issue or contact the developer.

## Disclaimer

This tool estimates password strength based on common security practices. While helpful, no password is 100% secure. Always follow your organization's password policies and use a password manager for storing sensitive credentials.

---

**Created on**: April 15, 2026
**Version**: 1.0
**Status**: Production Ready
