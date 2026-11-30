import { defineStore } from "pinia";
import Foglalas from "../classes/foglalas.js";
import Szoba from "../classes/szoba.js";

export const useHotelStore = defineStore("hotel", {
    state: () => ({
        szobak: [
            new Szoba(101, "Egyágyas", 1, 18000),
            new Szoba(102, "Kétágyas", 2, 26000),
            new Szoba(103, "Kétágyas", 2, 26000),
            new Szoba(104, "Háromágyas", 3, 34000),
            new Szoba(105, "Kétágyas", 2, 28000),
            new Szoba(106, "Családi", 4, 42000),
            new Szoba(107, "Egyágyas", 1, 18000),
            new Szoba(108, "Családi", 4, 45000),
        ],
        foglalasok: [
            new Foglalas(1, "Kovács Anna", 101, "2026-12-01", "2026-12-04", 1),
            new Foglalas(2, "Nagy Péter", 102, "2026-12-02", "2026-12-06", 2),
            new Foglalas(3, "Szabó Júlia", 104, "2026-12-05", "2026-12-08", 3),
            new Foglalas(4, "Tóth Gábor", 106, "2026-12-10", "2026-12-14", 4),
            new Foglalas(5, "Varga Eszter", 108, "2026-12-15", "2026-12-18", 2),
        ],
    }),
    actions: {
        hozzaadSzobat(szam, tipus, ferohely, ar) {
            const szoba = new Szoba(szam, tipus, ferohely, ar);
            this.szobak.push(szoba);
            return szoba;
        },
        torolSzobat(szam) {
            const eredetiHossz = this.szobak.length;
            this.szobak = this.szobak.filter((szoba) => szoba.getSzam() !== szam);
            return this.szobak.length < eredetiHossz;
        },
        hozzaadFoglalast(id, nev, szobaszam, erkezes, tavozas, vendegszam) {
            const foglalas = new Foglalas(id, nev, szobaszam, erkezes, tavozas, vendegszam);
            this.foglalasok.push(foglalas);
            return foglalas;
        },
        modositFoglalast(id, nev, szobaszam, erkezes, tavozas, vendegszam) {
            const foglalas = this.foglalasok.find((elem) => elem.getId() === id);
            if (!foglalas) {
                return false;
            }

            foglalas.setNev(nev);
            foglalas.setSzobaszam(szobaszam);
            foglalas.setErkezes(erkezes);
            foglalas.setTavozas(tavozas);
            foglalas.setVedegszam(vendegszam);
            return true;
        },
        torolFoglalast(id) {
            const eredetiHossz = this.foglalasok.length;
            this.foglalasok = this.foglalasok.filter((foglalas) => foglalas.getId() !== id);
            return this.foglalasok.length < eredetiHossz;
        },
    },
});