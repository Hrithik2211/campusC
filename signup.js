
document.addEventListener("DOMContentLoaded", function () {
    const signUpForm = document.getElementById("signupForm");

    if (!signUpForm) {
        return;
    }

    signUpForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullNameInput = document.getElementById("fullname");
        const emailInput = document.getElementById("email");
        const passwordInput = document.getElementById("password");
        const confirmPasswordInput = document.getElementById("confirmPassword");

        const fullName = fullNameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const passwordError = document.getElementById("passwordError");
        const confirmPasswordError = document.getElementById("confirmPasswordError");

        [fullNameInput, emailInput, passwordInput, confirmPasswordInput].forEach(function (input) {
            input.classList.remove("error", "success");
        });

        nameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
        confirmPasswordError.textContent = "";

        let isValid = true;

        if (fullName === "") {
            nameError.textContent = "Full name is required";
            fullNameInput.classList.add("error");
            isValid = false;
        } else {
            fullNameInput.classList.add("success");
        }

        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (email === "") {
            emailError.textContent = "Email is required";
            emailInput.classList.add("error");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            emailError.textContent = "Enter a valid email";
            emailInput.classList.add("error");
            isValid = false;
        } else {
            emailInput.classList.add("success");
        }

        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;
        if (password === "") {
            passwordError.textContent = "Password is required";
            passwordInput.classList.add("error");
            isValid = false;
        } else if (!passwordPattern.test(password)) {
            passwordError.textContent = "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character.";
            passwordInput.classList.add("error");
            isValid = false;
        } else {
            passwordInput.classList.add("success");
        }

        if (confirmPassword === "") {
            confirmPasswordError.textContent = "Please confirm your password";
            confirmPasswordInput.classList.add("error");
            isValid = false;
        } else if (password !== confirmPassword) {
            confirmPasswordError.textContent = "Passwords do not match";
            confirmPasswordInput.classList.add("error");
            isValid = false;
        } else {
            confirmPasswordInput.classList.add("success");
        }

        let users = [];
        try {
            users = JSON.parse(localStorage.getItem("users") || "[]");
        } catch (error) {
            users = [];
        }

        const emailExists = users.some(function (user) {
            return user && user.email === email;
        });

        if (emailExists) {
            emailError.textContent = "Email already exists";
            emailInput.classList.add("error");
            isValid = false;
        }

        if (isValid) {
            const user = {
                fullName,
                email,
                password
            };
            users.push(user);
            localStorage.setItem("users", JSON.stringify(users));

            Toastify({
                text: "✅ Signup Successful!",
                duration: 3000,
                gravity: "top",
                position: "right",
                close: true,
                stopOnFocus: true,
                style: {
                    background: "#28a745"
                }
            }).showToast();

            setTimeout(function () {
                window.location.replace("login.html");
            }, 3000);
        }
    });
});

