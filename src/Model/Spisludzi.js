export class SpisLudzi {
    constructor() {
        this.lista = [];
    }

    dodajOsobe(osoba) {
        this.lista.push(osoba);
    }

    szukaj(fraza) {
        const filtr = fraza.toLowerCase();
        return this.lista.filter(o =>
            (o.imie + " " + o.nazwisko + " " + o.adres.ulica + " " + o.adres.miasto + " " + o.adres.kod)
            .toLowerCase()
            .includes(filtr)
        );
    }
}