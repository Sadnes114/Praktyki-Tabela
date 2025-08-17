import { ValidationError } from "./ValidationError.js";
import { Adres } from "/Adres.js";

export class Osoba {
    constructor(imie, nazwisko, adres) {
        if (!imie || imie.trim().length < 2) {
            throw new ValidationError("Imię", "Musi mieć co najmniej 2 znaki");
        }
        if (!nazwisko || nazwisko.trim().length < 2) {
            throw new ValidationError("Nazwisko", "Musi mieć co najmniej 2 znaki");
        }
        if (!(adres instanceof Adres)) {
            throw new ValidationError("Adres", "Nieprawidłowy obiekt adresu");
        }

        this.imie = imie;
        this.nazwisko = nazwisko;
        this.adres = adres;
    }
}