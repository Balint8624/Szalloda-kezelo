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

        this.setId = this.setId.bind(this)
        this.setNev = this.setNev.bind(this)
        this.setSzobaszam = this.setSzobaszam.bind(this)
        this.setErkezes = this.setErkezes.bind(this)
        this.setTavozas = this.setTavozas.bind(this)
        this.setVedegszam = this.setVedegszam.bind(this)
        this.getId = this.getId.bind(this)
        this.getNev = this.getNev.bind(this)
        this.getSzobaszam = this.getSzobaszam.bind(this)
        this.getErkezes = this.getErkezes.bind(this)
        this.getTavozas = this.getTavozas.bind(this)
        this.getVedegszam = this.getVedegszam.bind(this)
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