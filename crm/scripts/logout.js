function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("tokenType");
    localStorage.removeItem("expiresIn");
    window.location.href = "../login/login.html";
}
