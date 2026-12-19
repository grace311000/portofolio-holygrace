
function login(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "holygrace" && password === "12345") {

        sessionStorage.setItem("statuslogin", "berhasil");

        window.location.href = "dashboard.html";

    } else {

        alert("Username atau password salah!");

    }
}

function cekLogin() {
    if (sessionStorage.getItem("statuslogin") !== "berhasil") {
        window.location.href = "login.html";
    }
}

function logout() {
    sessionStorage.removeItem("statuslogin");
    window.location.href = "index.html";
}
