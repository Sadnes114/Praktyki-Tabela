import { Osoba } from "/model/Osoba.js";
import { Adres } from "/model/Adres.js";
import { SpisLudzi } from "/model/SpisLudzi.js";
import { ValidationError } from "/model/ValidationError.js";

const tabela = document.getElementById("Table");
const szukajInput = document.getElementById("searchInput");
const form = document.getElementById("addForm");

const errorDiv = document.createElement("div");
errorDiv.style.color = "red";
form.appendChild(errorDiv);

const spis = new SpisLudzi();

spis.dodajOsobe(new Osoba("Mikołaj", "Przypis", new Adres("ul. Palmowa 1", "Wrocław", "60-501")));
spis.dodajOsobe(new Osoba("Anna", "Wisła", new Adres("ul. Piasta 6", "Szczecin", "33-012")));
spis.dodajOsobe(new Osoba("Konrad", "Zieliński", new Adres("ul. Galicyjska 3", "Warszawa", "40-053")));

function generujTabele(lista) {
    tabela.innerHTML = lista.map(o => `
        <tr>
            <td>${o.imie}</td>
            <td>${o.nazwisko}</td>
            <td>${o.adres.ulica}</td>
            <td>${o.adres.miasto}</td>
            <td>${o.adres.kod}</td>
        </tr>
    `).join("");
}

form.addEventListener("submit", e => {
    e.preventDefault();
    errorDiv.textContent = "";

    try {
        const imie = document.getElementById("imie").value;
        const nazwisko = document.getElementById("nazwisko").value;
        const ulica = document.getElementById("ulica").value;
        const miasto = document.getElementById("miasto").value;
        const kod = document.getElementById("kod").value;

        const adres = new Adres(ulica, miasto, kod);
        const osoba = new Osoba(imie, nazwisko, adres);

        spis.dodajOsobe(osoba);
        generujTabele(spis.lista);

        e.target.reset();
    } catch (err) {
        if (err instanceof ValidationError) {
            errorDiv.textContent = err.message;
        } else {
            console.error(err);
        }
    }
});

szukajInput.addEventListener("keyup", () => {
    generujTabele(spis.szukaj(szukajInput.value));
});

generujTabele(spis.lista);