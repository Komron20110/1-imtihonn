document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#sendBtn").addEventListener("click", (e) => {
        e.preventDefault();

        let username = document.querySelector("#username").value.trim();
        let password = document.querySelector("#password").value.trim();

        let user = Users.find(u => u.username === username && u.password === password);

        if (user) {
            localStorage.setItem("username", user.username);
            localStorage.setItem("password", user.password);
            localStorage.setItem("role", user.role);

            window.location.href = "adminpanel.html";
        } else {
            alert("❌ Неверный логин или пароль!");
        }
    });
});