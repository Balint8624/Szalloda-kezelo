export default class foglalas {
    #id;
    #nev;
    #szobaszam;
    #erkezes;
    #tavozas;
    #vedegszam;

    constructor(id, nev, szobaszam, erkezes, tavozas, vendegszam) {
        this.setId(id)
        this.setNev(nev)
        this.setSzobaszam(szobaszam)
        this.setErkezes(erkezes)
        this.setTavozas(tavozas)
        this.setVedegszam(vendegszam)
    }

    
    getId() {
        return this.#id;
    }

    getNev() {
        return this.#nev;
    }

    getSzobaszam() {
        return this.#szobaszam;
    }

    getErkezes() {
        return this.#erkezes;
    }

    getTavozas() {
        return this.#tavozas;
    }

    getVedegszam() {
        return this.#vedegszam;
    }

    
    setId(ertek) {
        this.#id = ertek;
    }

    setNev(ertek) {
        this.#nev = ertek;
    }

    setSzobaszam(ertek) {
        this.#szobaszam = ertek;
    }

    setErkezes(ertek) {
        this.#erkezes = ertek;
    }

    setTavozas(ertek) {
        this.#tavozas = ertek;
    }

    setVedegszam(ertek) {
        this.#vedegszam = ertek;
    }
}