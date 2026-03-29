document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signupForm');
    const fName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const terms = document.getElementById('termsControl');
    const submitBtn = document.getElementById('submitBtn');

    // Display Error Functions
    function showError(input, elementId) {
        document.getElementById(elementId).classList.add('active');
        input.classList.add('error');
    }
    function removeError(input, elementId) {
        document.getElementById(elementId).classList.remove('active');
        input.classList.remove('error');
    }

    // Checking email regex
    function isValidEmail(email) {
        const re = /^(([^<>()[\\]\\\\.,;:\\s@"]+(\\.[^<>()[\\]\\\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Validations triggers
    function validateFormLive() {
        let isFormValid = true;
        
        if (fName.value.trim() === '') isFormValid = false;
        if (!isValidEmail(email.value.trim())) isFormValid = false;
        if (password.value.length < 8) isFormValid = false;
        if (!terms.checked) isFormValid = false;

        // Toggle submit button state
        if (isFormValid) {
            submitBtn.classList.add('active');
            submitBtn.disabled = false;
        } else {
            submitBtn.classList.remove('active');
            submitBtn.disabled = true;
        }
    }

    fName.addEventListener('blur', () => {
        if (fName.value.trim() === '') showError(fName, 'fullNameError');
        else removeError(fName, 'fullNameError');
    });

    email.addEventListener('blur', () => {
        if (!isValidEmail(email.value.trim())) showError(email, 'emailError');
        else removeError(email, 'emailError');
    });

    password.addEventListener('blur', () => {
        if (password.value.length < 8) showError(password, 'passwordError');
        else removeError(password, 'passwordError');
    });

    // Listen sequentially for changing inputs to toggle button
    fName.addEventListener('input', validateFormLive);
    email.addEventListener('input', validateFormLive);
    password.addEventListener('input', validateFormLive);
    terms.addEventListener('change', () => {
        if(!terms.checked) document.getElementById('termsError').classList.add('active');
        else document.getElementById('termsError').classList.remove('active');
        validateFormLive();
    });

    // Initial check (disabled by default)
    validateFormLive();

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if(submitBtn.classList.contains('active')) {
            form.style.display = 'none';
            document.querySelector('.form-header').style.display = 'none';
            document.getElementById('successMessage').style.display = 'block';
            
            // Re-direct back to index after 3s
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        }
    });
});
