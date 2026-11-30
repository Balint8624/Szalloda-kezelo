import { defineStore } from "pinia";
import { ref } from "vue";
import Foglalas from "../classes/foglalas.js";
import Szoba from "../classes/szoba.js";

export const useHotelStore = defineStore("hotel", () => {
    const szobak = ref([
        new Szoba(101, "Egyágyas", 1, 18000),
        new Szoba(102, "Kétágyas", 2, 26000),
        new Szoba(103, "Kétágyas", 2, 26000),
        new Szoba(104, "Háromágyas", 3, 34000),
        new Szoba(105, "Kétágyas", 2, 28000),
        new Szoba(106, "Családi", 4, 42000),
        new Szoba(107, "Egyágyas", 1, 18000),
        new Szoba(108, "Családi", 4, 45000),
    ]);

    const foglalasok = ref([
        new Foglalas(1, "Kovács Anna", 101, "2026-12-01", "2026-12-04", 1),
        new Foglalas(2, "Nagy Péter", 102, "2026-12-02", "2026-12-06", 2),
        new Foglalas(3, "Szabó Júlia", 104, "2026-12-05", "2026-12-08", 3),
        new Foglalas(4, "Tóth Gábor", 106, "2026-12-10", "2026-12-14", 4),
        new Foglalas(5, "Varga Eszter", 108, "2026-12-15", "2026-12-18", 2),
    ]);

    function torolSzobat(szam) {
        const eredetiHossz = szobak.value.length;
        szobak.value = szobak.value.filter((szoba) => szoba.getSzam() !== szam);
        return szobak.value.length < eredetiHossz;
    }

    function hozzaadFoglalast(id, nev, szobaszam, erkezes, tavozas, vendegszam) {
        const foglalas = new Foglalas(id, nev, szobaszam, erkezes, tavozas, vendegszam);
        foglalasok.value.push(foglalas);
        return foglalas;
    }

    function modositFoglalast(id, nev, szobaszam, erkezes, tavozas, vendegszam) {
        const foglalas = foglalasok.value.find((elem) => elem.getId() === id);
        if (!foglalas) {
            return false;
        }

        foglalas.setNev(nev);
        foglalas.setSzobaszam(szobaszam);
        foglalas.setErkezes(erkezes);
        foglalas.setTavozas(tavozas);
        foglalas.setVedegszam(vendegszam);
        return true;
    }

    function torolFoglalast(id) {
        const eredetiHossz = foglalasok.value.length;
        foglalasok.value = foglalasok.value.filter((foglalas) => foglalas.getId() !== id);
        return foglalasok.value.length < eredetiHossz;
    }

    return {
        szobak,
        foglalasok,
        torolSzobat,
        hozzaadFoglalast,
        modositFoglalast,
        torolFoglalast,
    };
});