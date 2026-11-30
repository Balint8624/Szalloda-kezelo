<script setup>
import { computed, nextTick, ref } from "vue";
import Rooms from "./components/Rooms.vue";
import Foglalas from "./components/Foglalas.vue";
import AktivFoglalasok from "./components/AktivFoglalasok.vue";
import { useToday } from "./composables/useToday.js";
import { useHotelStore } from "./state/store.js";

const hotelStore = useHotelStore();
const maiDatum = useToday();
const foglalasForm = ref(null);
const kivalasztottSzoba = ref(null);
const modositandoFoglalas = ref(null);

const szobaszam = computed(() => hotelStore.szobak.length);
const foglalasSzam = computed(() => hotelStore.foglalasok.length);
const szabadSzobak = computed(() => {
    return hotelStore.szobak.filter((szoba) => !hotelStore.foglalasok.some((foglalas) =>
        foglalas.getSzobaszam() === szoba.getSzam()
        && foglalas.getErkezes() <= maiDatum.value
        && foglalas.getTavozas() > maiDatum.value
    )).length;
});

async function ujFoglalas(szam) {
    modositandoFoglalas.value = null;
    kivalasztottSzoba.value = szam;
    await nextTick();
    foglalasForm.value?.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function foglalasModositasa(foglalas) {
    kivalasztottSzoba.value = null;
    modositandoFoglalas.value = foglalas;
    await nextTick();
    foglalasForm.value?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function foglalasTorlese(id) {
    hotelStore.torolFoglalast(id);
}

</script>

<template>
    <header>
        <nav class="navbar navhatter bg-body-tertiary">
            <div class="container-fluid d-flex justify-content-between">
                <div>
                    <a class="navbar-brand" href="#">Harmónia</a>
                </div>
                
                <div class="py-2  d-flex gap-4">
                    <a href="#szobak">Szobák</a>
                    <a href="#aktiv-foglalasok">Foglalások</a>
                    <a href="#foglalas" class="ujFoglalas">+ Új Foglalás</a>
                </div>
            </div>
        </nav>

        <div class="d-flex justify-content-between py-5 focimhatter px-5">
            <div>
                <p class="cimfelett">🔆 recepciós munkafelület</p>
                <h1>Minden foglalás. <br><span class="egyhely">Egy helyen.</span></h1>
                <p>Tekintse át a szobák állapotát, kezelje a vendégek foglalásait gyorsan és magabiztosan</p>
            </div>

            <div class="infok d-flex">
                <div class="p-3 text-center border-end">
                    <p class="fs-1">{{ szobaszam }}</p>
                    <p>szoba</p>
                </div>

                <div class="p-3 text-center border-end">
                    <p class="fs-1">{{ foglalasSzam }}</p>
                    <p>foglalás</p>
                </div>

                <div class="p-3 text-center">
                    <p class="fs-1">{{ szabadSzobak }}</p>
                    <p>szabad <br>most</p>
                </div>
            </div>
        </div>
    </header>

    <main class="p-5">
        <div id="szobak">
            <Rooms @book-room="ujFoglalas" />
        </div>
        <AktivFoglalasok
            @edit-reservation="foglalasModositasa"
            @delete-reservation="foglalasTorlese"
        />
        <div ref="foglalasForm">
            <Foglalas
                :initial-room-number="kivalasztottSzoba"
                :reservation-to-edit="modositandoFoglalas"
                @reservation-added="kivalasztottSzoba = null"
                @reservation-updated="modositandoFoglalas = null"
                @edit-cancelled="modositandoFoglalas = null"
            />
        </div>
    </main>
</template>

<style scoped>

.navhatter {
    background-color: #153F36 !important;
    padding-top: 15px;
    padding-bottom: 15px;
}

a {
    color: #fff;
    text-decoration: none;
}

.ujFoglalas {
    background-color: #fff;
    padding: 5px;
    color: #000;
    border-radius: 5px;
}

.cimfelett {
    color: #ff8c00;
    font-variant: small-caps;
    font-size: 13px;
}

.focimhatter {
    background-color: #133830;
    color: #fff;
}

.egyhely {
    color: #E4C590;
    font-style: italic;
}

.infok {
    border: solid 1px #fff;
    border-radius: 20px;
    background-color: #25443D;
    margin-right: 10%;
    height: fit-content;
    align-content: center;
}

@media (max-width: 760px) {
    .focimhatter {
        flex-direction: column;
        gap: 24px;
        padding: 32px 20px !important;
    }

    .infok {
        width: fit-content;
        margin-right: 0;
    }

    main {
        padding: 24px 16px !important;
    }
}

</style>