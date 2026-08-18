console.log("Script loaded!");

const loginForm = document.getElementById("loginForm");
console.log("Login form:", loginForm);

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        console.log("Form submitted!");

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const message = document.getElementById("message");

        console.log("Username:", username);
        console.log("Password:", password);

        // Username dan password contoh
        if (username === "Daffa" && password === "11042009") {
            message.style.color = "green";
            message.textContent = "Login berhasil!";

            setTimeout(() => {
                window.location.href = "home.html";
            }, 1000);

        } else {
            message.style.color = "red";
            message.textContent = "Username atau password salah!";
        }
    });
} else {
    console.error("Login form tidak ditemukan!");
}