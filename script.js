// script.js

// Form validation and interactive features

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent form from submitting
        validateForm();  
    });

    function validateForm() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        let valid = true;

        if (name === '') {
            alert('Name is required.');
            valid = false;
        }

        if (email === '') {
            alert('Email is required.');
            valid = false;
        } else if (!isValidEmail(email)) {
            alert('Invalid email format.');
            valid = false;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters long.');
            valid = false;
        }

        if (valid) {
            alert('Form submitted successfully!');
            form.submit(); // Submit the form if all validations pass
        }
    }

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});
