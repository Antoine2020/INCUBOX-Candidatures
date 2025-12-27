let candidatures = JSON.parse(localStorage.getItem("candidatures")) || [];
const tbody = document.querySelector("#tableCandidature tbody");
const searchInput = document.getElementById("searchInput");

let currentPage = 1;
const rowsPerPage = 5;

/* ===============================
    AFFICHAGE TABLEAU
================================= */
function renderTable(data) {
    tbody.innerHTML = "";

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="20">Aucune candidature</td></tr>`;
        return;
    }

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const pageData = data.slice(start, end);

    pageData.forEach((c, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${c.nom}</td>
            <td>${c.postnom}</td>
            <td>${c.prenom}</td>
            <td>${c.genre}</td>
            <td>${c.etatCivil}</td>
            <td>${c.nationaliteActuelle}</td>
            <td>${c.dateNaissance}</td>
            <td>${c.lieuNaissance}</td>
            <td>${c.photo}</td>
            <td>${c.typePieceIdentite}</td>
            <td>${c.numeroPieceIdentite}</td>
            <td>${c.photoPieceIdentite}</td>
            <td>${c.adresseEmail}</td>
            <td>${c.numeroTelephone}</td>
            <td>${c.numeroTelephoneSecondaire}</td>
            <td>${c.adressePhysique}</td>
            <td>${c.provinceResidence}</td>
            <td>${c.villeTerritoire}</td>
            <td>${c.projet}</td>
            <td class="actions">
                <button onclick="editCandidature(${index})" class="btn-edit">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button onclick="deleteCandidature(${index})" class="btn-delete">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById("pageInfo").textContent =
        `Page ${currentPage} / ${Math.ceil(data.length / rowsPerPage)}`;
}

/* ===============================
    MODIFIER
================================= */
function editCandidature(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "inscription.html";
}

/* ===============================
   SUPPRIMER
================================= */
function deleteCandidature(index) {
    if (!confirm("Supprimer cette candidature ?")) return;
    candidatures.splice(index, 1);
    localStorage.setItem("candidatures", JSON.stringify(candidatures));
    renderTable(candidatures);
}

/* ===============================
    RECHERCHE
================================= */
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = candidatures.filter(c =>
        c.nom.toLowerCase().includes(value) ||
        c.projet.toLowerCase().includes(value)
    );
    currentPage = 1;
    renderTable(filtered);
});

/* ===============================
    PAGINATION
================================= */
function nextPage() {
    if (currentPage * rowsPerPage < candidatures.length) {
        currentPage++;
        renderTable(candidatures);
    }
}
function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderTable(candidatures);
    }
}

/* ===============================
    EXPORT EXCEL
================================= */
function exportExcel() {
    const ws = XLSX.utils.json_to_sheet(candidatures);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Candidatures");
    XLSX.writeFile(wb, "candidatures_incubox.xlsx");
}


renderTable(candidatures);
