import { ValidationError } from "./ValidationError.js";

export class Adres {
    constructor(ulica, miasto, kod) {
        if (!ulica || ulica.trim().length < 3) {
            throw new ValidationError("Ulica", "Musi mieć co najmniej 3 znaki");
        }
        if (!miasto || miasto.trim().length < 2) {
            throw new ValidationError("Miasto", "Musi mieć co najmniej 2 znaki");
        }
        const kodRegex = /^[0-9]{2}-[0-9]{3}$/;
        if (!kodRegex.test(kod)) {
            throw new ValidationError("Kod pocztowy", "Musi być w formacie 00-000");
        }

        this.ulica = ulica;
        this.miasto = miasto;
        this.kod = kod;
    }
}
