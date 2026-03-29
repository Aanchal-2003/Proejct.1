document.addEventListener('DOMContentLoaded', () => {
    // 1. Cookie Banner Logic
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesBtn = document.getElementById('accept-cookies');
    
    // Check if user already accepted cookies
    if(localStorage.getItem('cookiesAccepted')) {
        cookieBanner.style.display = 'none';
    }

    acceptCookiesBtn.addEventListener('click', () => {
        cookieBanner.style.display = 'none';
        localStorage.setItem('cookiesAccepted', 'true');
    });

    // 2. Countdown Timer Logic
    // Set the end date provided: Mar 30 2026, 12:00 am IST
    const countDownDate = new Date("Mar 30, 2026 00:00:00").getTime();

    const updateCountdown = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        // Calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display results
        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

        // If countdown is over
        if (distance < 0) {
            clearInterval(updateCountdown);
            document.getElementById("countdown").innerHTML = "CHALLENGE ENDED";
        }
    }, 1000);

    // 3. Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            if(targetId) {
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 60, // Adjust for navbar height
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 4. Modal Interactivity
    const modal = document.getElementById('signupModal');
    const openBtns = document.querySelectorAll('.open-modal');
    const closeBtn = document.querySelector('.close-btn');

    openBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        resetForm();
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            resetForm();
        }
    });

    // 5. Form Validation Logic
    const form = document.getElementById('signupForm');
    
    // Inputs
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const terms = document.getElementById('termsControl');

    function showError(input, elementId) {
        const formGroup = input.closest('.form-group') || input.closest('.col');
        formGroup.classList.add('error');
        input.classList.add('error-input');
    }

    function removeError(input, elementId) {
        const formGroup = input.closest('.form-group') || input.closest('.col');
        formGroup.classList.remove('error');
        input.classList.remove('error-input');
    }

    function checkEmail(email) {
        const re = /^(([^<>()[\\]\\\\.,;:\\s@"]+(\\.[^<>()[\\]\\\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Live validation on blur
    firstName.addEventListener('blur', () => {
        if (firstName.value.trim() === '') showError(firstName, 'firstNameError');
        else removeError(firstName, 'firstNameError');
    });

    lastName.addEventListener('blur', () => {
        if (lastName.value.trim() === '') showError(lastName, 'lastNameError');
        else removeError(lastName, 'lastNameError');
    });

    email.addEventListener('blur', () => {
        if (!checkEmail(email.value.trim())) showError(email, 'emailError');
        else removeError(email, 'emailError');
    });

    password.addEventListener('blur', () => {
        if (password.value.length < 8) showError(password, 'passwordError');
        else removeError(password, 'passwordError');
    });

    confirmPassword.addEventListener('blur', () => {
        if (confirmPassword.value !== password.value || confirmPassword.value === '') showError(confirmPassword, 'confirmPasswordError');
        else removeError(confirmPassword, 'confirmPasswordError');
    });

    // Validate on submit
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;

        if (firstName.value.trim() === '') {
            showError(firstName, 'firstNameError');
            isValid = false;
        }

        if (lastName.value.trim() === '') {
            showError(lastName, 'lastNameError');
            isValid = false;
        }

        if (!checkEmail(email.value.trim())) {
            showError(email, 'emailError');
            isValid = false;
        }

        if (password.value.length < 8) {
            showError(password, 'passwordError');
            isValid = false;
        }

        if (confirmPassword.value !== password.value || confirmPassword.value === '') {
            showError(confirmPassword, 'confirmPasswordError');
            isValid = false;
        }

        if (!terms.checked) {
            const formGroup = terms.closest('.terms');
            formGroup.classList.add('error');
            isValid = false;
        } else {
            const formGroup = terms.closest('.terms');
            formGroup.classList.remove('error');
        }

        if (isValid) {
            // Show Success Message & Hide Form
            form.style.display = 'none';
            document.getElementById('successMessage').style.display = 'flex';
            
            // Auto close modal after 3 seconds
            setTimeout(() => {
                modal.style.display = 'none';
                resetForm();
            }, 3000);
        }
    });

    function resetForm() {
        form.reset();
        form.style.display = 'block';
        document.getElementById('successMessage').style.display = 'none';
        
        // Remove all block errors
        const errorInputs = document.querySelectorAll('.error-input');
        errorInputs.forEach(input => input.classList.remove('error-input'));
        
        const errorGroups = document.querySelectorAll('.error');
        errorGroups.forEach(group => group.classList.remove('error'));
    }
});
