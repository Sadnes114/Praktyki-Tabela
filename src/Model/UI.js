export class UI {
    static generujTabele(lista, tabelaElement) {
        tabelaElement.innerHTML = lista.map(o => `
            <tr>
                <td>${o.imie}</td>
                <td>${o.nazwisko}</td>
                <td>${o.adres.ulica}</td>
                <td>${o.adres.miasto}</td>
                <td>${o.adres.kod}</td>
            </tr>
        `).join("");
    }

    static pokazBlad(errorBox, message) {
        errorBox.textContent = message;
    }

    static wyczyscBlad(errorBox) {
        errorBox.textContent = "";
    }
}