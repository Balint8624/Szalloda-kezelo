export default class Szoba {
    #szam
    #tipus
    #ferohely
    #ar

    constructor(szam, tipus, ferohely, ar){
        this.#szam = szam
        this.#tipus = tipus
        this.#ferohely = ferohely
        this.#ar = ar

        this.getSzam = this.getSzam.bind(this)
        this.getTipus = this.getTipus.bind(this)
        this.getFerohely = this.getFerohely.bind(this)
        this.getAr = this.getAr.bind(this)
    }

    getSzam(){
        return(this.#szam)
    }

    getTipus(){
        return(this.#tipus)
    }

    getFerohely(){
        return(this.#ferohely)
    }

    getAr(){
        return(this.#ar)
    }



}