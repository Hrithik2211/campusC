const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("mail-id").value.trim();
    const password = document.getElementById("password").value;

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    emailError.textContent = "";
    passwordError.textContent = "";

    let isValid = true;

    if (email === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    }

    if (password === "") {
        passwordError.textContent = "Password is required";
        isValid = false;
    }

    if (!isValid) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(function(user) {
        return user.email === email;
    });

    if (!user) {
        emailError.textContent = "Account not found";
        return;
    }

    if (user.password !== password) {
        passwordError.textContent = "Incorrect password";
        return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));

    Toastify({

        text: "Login Successful!",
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
        window.location.href = "dashboard.html";
    }, 3000);   
});