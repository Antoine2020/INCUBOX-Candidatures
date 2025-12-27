console.log("inscription.js chargé");

const form = document.getElementById("formInscription");

/* ===============================
   ✏️ MODE ÉDITION (pré-remplissage)
================================= */
window.addEventListener("DOMContentLoaded", () => {
    const editIndex = localStorage.getItem("editIndex");
    if (editIndex === null) return;

    const candidatures = JSON.parse(localStorage.getItem("candidatures")) || [];
    const c = candidatures[editIndex];
    if (!c) return;

    document.getElementById("nom").value = c.nom;
    document.getElementById("postnom").value = c.postnom;
    document.getElementById("prenom").value = c.prenom;
    document.getElementById("genre").value = c.genre;
    document.getElementById("etatCivil").value = c.etatCivil;
    document.getElementById("nationaliteActuelle").value = c.nationaliteActuelle;
    document.getElementById("datenaissance").value = c.dateNaissance;
    document.getElementById("lieuNaissance").value = c.lieuNaissance;
    document.getElementById("typePieceIdentite").value = c.typePieceIdentite;
    document.getElementById("numeroPieceIdentite").value = c.numeroPieceIdentite;
    document.getElementById("adresseEmail").value = c.adresseEmail;
    document.getElementById("numeroTelephone").value = c.numeroTelephone;
    document.getElementById("numeroTelephoneSecondaire").value = c.numeroTelephoneSecondaire;
    document.getElementById("adressePhysique").value = c.adressePhysique;
    document.getElementById("provinceResidence").value = c.provinceResidence;
    document.getElementById("villeTerritoire").value = c.villeTerritoire;
    document.getElementById("motDePasse").value = c.motDePasse;
    document.getElementById("projet").value = c.projet;
});

/* ===============================
   📥 SOUMISSION FORMULAIRE
================================= */
form.addEventListener("submit", function (e) {
    e.preventDefault();

    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    const nom = document.getElementById("nom").value.trim();
    const genre = document.getElementById("genre").value;
    const projet = document.getElementById("projet").value.trim();

    let valide = true;

    if (nom === "") {
        showError("err-nom", "Le nom est requis");
        valide = false;
    }
    if (genre === "") {
        showError("err-genre", "Le genre est requis");
        valide = false;
    }
    if (projet === "") {
        showError("err-projet", "Le projet est requis");
        valide = false;
    }

    if (!valide) return;

    const candidature = {
        id: Date.now(),
        nom,
        postnom: postnom.value.trim(),
        prenom: prenom.value.trim(),
        genre,
        etatCivil: etatCivil.value,
        nationaliteActuelle: nationaliteActuelle.value,
        dateNaissance: datenaissance.value,
        lieuNaissance: lieuNaissance.value.trim(),
        photo: photo.files[0]?.name || "",
        typePieceIdentite: typePieceIdentite.value,
        numeroPieceIdentite: numeroPieceIdentite.value.trim(),
        photoPieceIdentite: imagePieceIdentite.files[0]?.name || "",
        adresseEmail: adresseEmail.value.trim(),
        numeroTelephone: numeroTelephone.value.trim(),
        numeroTelephoneSecondaire: numeroTelephoneSecondaire.value.trim(),
        adressePhysique: adressePhysique.value.trim(),
        provinceResidence: provinceResidence.value.trim(),
        villeTerritoire: villeTerritoire.value.trim(),
        motDePasse: motDePasse.value.trim(),
        projet
    };

    let candidatures = JSON.parse(localStorage.getItem("candidatures")) || [];
    const editIndex = localStorage.getItem("editIndex");

    if (editIndex !== null) {
        candidatures[editIndex] = candidature;
        localStorage.removeItem("editIndex");
    } else {
        candidatures.push(candidature);
    }

    localStorage.setItem("candidatures", JSON.stringify(candidatures));

    alert("Candidature enregistrée !");
    form.reset();
    window.location.href = "inscription.html";
});

function showError(id, message) {
    document.getElementById(id).textContent = message;
}
