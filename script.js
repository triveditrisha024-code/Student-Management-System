// Login Form Validation

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    // Check empty fields
    if (email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    // Check email format
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    // Check password length
    if (password.length < 8) {
        alert("Password must be at least 8 characters!");
        return;
    }

    // Validation successful
    alert("Login validation successful!");

});
