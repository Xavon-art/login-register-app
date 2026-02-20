# 🔐 Auth Hub - Interactive Login & Register UI

A super smooth, interactive Authentication system with Dark/Light mode toggle designed with pure **Vanilla Web Technologies**. No frameworks, no bloat—just clean code and cool transitions.

![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge&logo=opensource&logoColor=white)
![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-blue?style=for-the-badge&logo=github&logoColor=white)
![Vibe](https://img.shields.io/badge/Vibe-Chill-purple?style=for-the-badge&logo=sparkles&logoColor=white)

## 🎨 Features

✨ **Dark/Light Mode Toggle** - Seamlessly switch between themes with smooth transitions  
🔐 **Interactive Login Form** - Clean and intuitive login interface with validation  
📝 **Registration Form** - Beautiful signup form with password strength validation  
🎯 **Form Validation** - Real-time validation with helpful error messages  
📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices  
⚡ **Smooth Animations** - Elegant transitions between forms and states  
💾 **Local Storage** - Remember theme preference across sessions  

## 🛠️ Built With

This project relies on the holy trinity of web development:

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

## ⚡ How It Works

### 1. **Theme Toggle System**
- The JavaScript detects clicks on the theme toggle button
- Applies or removes the `.lights-on` class from the `<body>` element
- CSS custom properties (variables) update all colors instantly
- Theme preference is saved to `localStorage` for persistence

### 2. **Form Switching**
- Uses CSS transitions and opacity to smoothly animate between login and register forms
- The active form receives the `.active` class with full visibility and interactivity
- Inactive forms are hidden with `opacity: 0` and `pointer-events: none`

### 3. **Form Validation**
- Email validation using regex pattern matching
- Password strength requirements:
  - Minimum 8 characters for registration
  - Must contain uppercase, lowercase, and numbers
  - Real-time validation as user types
- Error messages appear below each field
- Input fields get a red border when invalid

### 4. **Success States**
- Modal overlay appears after successful form submission
- Success message includes personalized greeting
- Form automatically resets and switches after 2 seconds
- Smooth animations for entry and exit

## 🏃‍♂️ How to Run

### 📂 No Installation Needed!

Since this is a static site, you don't need `npm`, `node`, or Python.

1. **Clone or Download**
   ```bash
   git clone https://github.com/your-username/auth-hub.git
   cd auth-hub
   ```

2. **Open the Folder**
   Navigate to the project directory.

3. **Launch**
   Simply double-click `index.html` to open it in Chrome, Firefox, Safari, or Edge.

## 📁 Project Structure

```
auth-hub/
├── index.html          # Main HTML structure
├── style.css           # Styling and theme variables
├── script.js           # Form handling and theme toggle logic
└── README.md           # Project documentation
```

## 🎨 How to Customize

### Change Colors

Open `style.css` and look for the theme variables:

```css
/* Dark Mode (Default) */
:root {
    --primary-color: #6366f1;
    --bg-primary: #0f172a;
    --text-primary: #f1f5f9;
    /* ... more variables ... */
}

/* Light Mode */
body.lights-on {
    --primary-color: #4f46e5;
    --bg-primary: #f8fafc;
    --text-primary: #1e293b;
    /* ... more variables ... */
}
```

### Adjust Transition Speed

```css
:root {
    --transition-speed: 0.3s; /* Change this value */
}
```

### Modify Form Fields

Add or remove form fields in `index.html`:

```html
<div class="form-group">
    <label for="fieldId">Label Text</label>
    <input type="text" id="fieldId" placeholder="Placeholder text" required>
    <span class="error-message" id="fieldIdError"></span>
</div>
```

Then add validation in `script.js`:

```javascript
const fieldValue = document.getElementById('fieldId').value.trim();
// Add validation logic
```

## 🔐 Form Validation Rules

### Login Form
- **Email**: Must be a valid email address
- **Password**: Must be at least 6 characters

### Register Form
- **Full Name**: Required, minimum 2 characters
- **Email**: Must be a valid email address
- **Password**: 
  - Minimum 8 characters
  - Must contain uppercase letters (A-Z)
  - Must contain lowercase letters (a-z)
  - Must contain numbers (0-9)
- **Confirm Password**: Must match the password field
- **Terms**: Must be checked to proceed

## 🎯 Features Breakdown

### Dark/Light Mode Toggle
Located in the top-right corner with smooth theme switching:
- 🌙 Moon icon for dark mode
- ☀️ Sun icon for light mode
- Preference saved to browser's `localStorage`
- Works across all pages and sessions

### Login Form
Simple and secure login with:
- Email validation
- Password field with toggle
- "Remember me" checkbox
- "Forgot password?" link
- Link to switch to registration form

### Register Form
Complete registration with:
- Full name field
- Email validation
- Password strength requirements
- Password confirmation matching
- Terms of Service agreement checkbox
- Clear error messages for each field

### Success Modal
Beautiful success confirmation with:
- Animated checkmark icon
- Personalized greeting message
- Auto-dismiss after 2 seconds
- Smooth modal animations

## 📱 Responsive Design

The UI automatically adapts to different screen sizes:

- **Desktop (1200px+)**: Full layout with sidebar info panel
- **Tablet (900px-1200px)**: Sidebar hidden, forms centered
- **Mobile (< 900px)**: Single column layout, optimized spacing

## 🌈 Color Palette

### Dark Mode (Default)
- **Primary**: Indigo (#6366f1)
- **Background**: Deep Blue (#0f172a)
- **Text**: Light Gray (#f1f5f9)
- **Borders**: Slate (#334155)

### Light Mode
- **Primary**: Indigo (#4f46e5)
- **Background**: White (#f8fafc)
- **Text**: Slate (#1e293b)
- **Borders**: Light Gray (#e2e8f0)

## 🚀 Performance

- **Zero Dependencies**: Pure HTML, CSS, and JavaScript
- **Lightweight**: Less than 50KB total
- **Fast Rendering**: No build process needed
- **Smooth Animations**: GPU-accelerated CSS transitions
- **Accessible**: Semantic HTML and ARIA labels

## 💾 Local Storage

The application uses browser's `localStorage` to:
- Remember user's theme preference
- Store "Remember me" checkbox state

No data is sent to any server.

## 🔒 Security Notes

This is a **frontend demonstration** only. For a production application, you must:
- Validate all inputs on the server
- Never send passwords in plain text
- Use HTTPS for all communications
- Implement proper authentication (OAuth, JWT, etc.)
- Hash passwords with bcrypt or similar
- Add CSRF protection
- Implement rate limiting

## 📝 Form Field Customization

### Adding a New Field

1. Add HTML in the form:
```html
<div class="form-group">
    <label for="newField">New Field</label>
    <input type="text" id="newField" placeholder="Placeholder" required>
    <span class="error-message" id="newFieldError"></span>
</div>
```

2. Add validation in JavaScript:
```javascript
const newField = document.getElementById('newField').value.trim();
const newFieldError = document.getElementById('newFieldError');

if (!newField) {
    showError(document.getElementById('newField'), newFieldError, 'Field is required');
    isValid = false;
}
```

## 🎓 Learning Resources

This project is perfect for learning:
- HTML form structure and attributes
- CSS variables and theming
- CSS animations and transitions
- JavaScript DOM manipulation
- Form validation techniques
- LocalStorage API
- Event handling and delegation
- Responsive design principles

## 🐛 Troubleshooting

### Theme not persisting?
- Check if localStorage is enabled in your browser
- Try clearing browser cache and reloading

### Form validation not working?
- Ensure JavaScript is enabled
- Check browser console for any errors
- Verify input IDs match in HTML and JavaScript

### Animations stuttering?
- Try using a different browser
- Close other browser tabs to free up resources
- Check for CPU-intensive background processes

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📧 Support

If you have any questions or need help, feel free to open an issue on GitHub.

---

**Made with ❤️ using Vanilla Web Technologies**

No frameworks. No dependencies. Just pure, beautiful code. 🎨
