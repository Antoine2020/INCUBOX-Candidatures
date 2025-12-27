function login() {
    // Identifiants prédéfinis
    const USERNAME = "admin";
    const PASSWORD = "1234";

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    if (username === USERNAME && password === PASSWORD) {
        // Stocker l'état de connexion
        localStorage.setItem("auth", "true");

        // Redirection vers la page d'inscription
        window.location.href = "inscription.html";
    } else {
        error.textContent = "Nom d'utilisateur ou mot de passe incorrect";
    }
}
