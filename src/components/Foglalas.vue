<script setup>
import { computed, ref, watch } from "vue";
import { useHotelStore } from "../state/store.js";

const props = defineProps({
    initialRoomNumber: {
        type: Number,
        default: null,
    },
});

const emit = defineEmits(["reservation-added"]);
const hotelStore = useHotelStore();

const nev = ref("");
const szobaszam = ref("");
const vendegszam = ref(1);
const erkezes = ref("");
const tavozas = ref("");
const hiba = ref("");
const siker = ref("");

const valasztottSzoba = computed(() =>
    hotelStore.szobak.find((szoba) => szoba.getSzam() === Number(szobaszam.value))
);

watch(
    () => props.initialRoomNumber,
    (roomNumber) => {
        szobaszam.value = roomNumber === null ? "" : String(roomNumber);
        if (roomNumber !== null) {
            hiba.value = "";
            siker.value = "";
        }
    },
    { immediate: true }
);

function rogzitFoglalast() {
    hiba.value = "";
    siker.value = "";

    if (!erkezes.value || !tavozas.value || tavozas.value <= erkezes.value) {
        hiba.value = "A távozás dátumának az érkezés után kell lennie.";
        return;
    }

    if (!valasztottSzoba.value) {
        hiba.value = "Válasszon egy szobát a foglaláshoz.";
        return;
    }

    if (Number(vendegszam.value) > valasztottSzoba.value.getFerohely()) {
        hiba.value = "A vendégek száma meghaladja a szoba férőhelyét.";
        return;
    }

    const utkozoFoglalas = hotelStore.foglalasok.some((foglalas) =>
        foglalas.getSzobaszam() === valasztottSzoba.value.getSzam()
        && foglalas.getErkezes() < tavozas.value
        && foglalas.getTavozas() > erkezes.value
    );

    if (utkozoFoglalas) {
        hiba.value = "A szoba ebben az időszakban már foglalt.";
        return;
    }

    const id = hotelStore.foglalasok.reduce(
        (legnagyobbId, foglalas) => Math.max(legnagyobbId, foglalas.getId()),
        0
    ) + 1;

    hotelStore.hozzaadFoglalast(
        id,
        nev.value.trim(),
        valasztottSzoba.value.getSzam(),
        erkezes.value,
        tavozas.value,
        Number(vendegszam.value)
    );

    siker.value = "A foglalást sikeresen rögzítettük.";
    nev.value = "";
    szobaszam.value = "";
    vendegszam.value = 1;
    erkezes.value = "";
    tavozas.value = "";
    emit("reservation-added");
}
</script>

<template>
    <section id="foglalas" class="booking-section" aria-labelledby="booking-title">
        <div class="booking-intro">
            <p class="eyebrow">Foglaláskezelés</p>
            <h2>Érkezéstől a távozásig, egyszerűen.</h2>
            <p class="booking-description">
                A rendszer ellenőrzi a dátumokat, a szoba kapacitását és az esetleges ütközéseket.
            </p>
            <ul>
                <li>Azonnali elérhetőség-ellenőrzés</li>
                <li>Biztonságos adatrögzítés</li>
                <li>Egyértelmű visszajelzések</li>
            </ul>
        </div>

        <form class="booking-form" @submit.prevent="rogzitFoglalast">
            <p class="eyebrow">Gyors ügyintézés</p>
            <h2 id="booking-title">Új foglalás</h2>
            <p class="form-hint">Minden mező kitöltése kötelező.</p>

            <label>
                Vendég neve
                <input v-model.trim="nev" type="text" placeholder="pl. Kiss Júlia" required>
            </label>

            <div class="form-row">
                <label>
                    Szoba
                    <select v-model="szobaszam" required>
                        <option value="" disabled>Válasszon szobát</option>
                        <option v-for="szoba in hotelStore.szobak" :key="szoba.getSzam()" :value="String(szoba.getSzam())">
                            {{ szoba.getSzam() }}. szoba — {{ szoba.getTipus() }}
                            ({{ szoba.getFerohely() }} fő)
                        </option>
                    </select>
                </label>
                <label>
                    Vendégek
                    <input
                        v-model.number="vendegszam"
                        type="number"
                        min="1"
                        :max="valasztottSzoba?.getFerohely() || undefined"
                        required
                    >
                </label>
            </div>

            <div class="form-row">
                <label>
                    Érkezés
                    <input v-model="erkezes" type="date" required>
                </label>
                <label>
                    Távozás
                    <input v-model="tavozas" type="date" :min="erkezes || undefined" required>
                </label>
            </div>

            <p v-if="hiba" class="form-message error" role="alert">{{ hiba }}</p>
            <p v-if="siker" class="form-message success" role="status">{{ siker }}</p>

            <button type="submit" class="submit-booking">✓ Foglalás rögzítése</button>
        </form>
    </section>
</template>

<style scoped>
.booking-section {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 48px;
    max-width: 1200px;
    margin: 56px auto 0;
    padding: 38px;
    border-radius: 20px;
    background: #f5f3ed;
    scroll-margin-top: 24px;
}

.eyebrow {
    margin: 0 0 8px;
    color: #bf813c;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.booking-intro h2 {
    max-width: 420px;
    margin: 0 0 14px;
    color: #173f36;
    font-family: Georgia, serif;
    font-size: clamp(1.7rem, 3vw, 2.4rem);
}

.booking-description,
.form-hint {
    color: #71817c;
    font-size: 0.88rem;
}

.booking-intro ul {
    display: grid;
    gap: 12px;
    margin: 24px 0 0;
    padding: 0;
    color: #52635d;
    font-size: 0.86rem;
    list-style: none;
}

.booking-intro li::before {
    content: "✓";
    margin-right: 10px;
    color: #23725e;
    font-weight: 700;
}

.booking-form {
    display: grid;
    gap: 14px;
    padding: 26px;
    border: 1px solid #e1e9e5;
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 5px 20px rgb(23 63 54 / 5%);
}

.booking-form h2 {
    margin: -8px 0 0;
    color: #173f36;
    font-family: Georgia, serif;
    font-size: 1.65rem;
}

.form-hint {
    margin: -9px 0 2px;
}

.booking-form label {
    display: grid;
    min-width: 0;
    gap: 6px;
    color: #52635d;
    font-size: 0.77rem;
    font-weight: 600;
}

.booking-form input,
.booking-form select {
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border: 1px solid #dce5e0;
    border-radius: 6px;
    background: white;
    color: #25443d;
    font: inherit;
    font-weight: 400;
}

.form-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
}

.form-message {
    margin: 0;
    font-size: 0.82rem;
}

.form-message.error {
    color: #a64c3c;
}

.form-message.success {
    color: #23725e;
}

.submit-booking {
    min-height: 42px;
    border: 0;
    border-radius: 6px;
    background: #205e50;
    color: white;
    font-size: 0.85rem;
}

.submit-booking:hover {
    background: #174b40;
}

@media (max-width: 760px) {
    .booking-section {
        grid-template-columns: 1fr;
        gap: 26px;
        padding: 22px;
    }
}

@media (max-width: 480px) {
    .booking-section {
        margin-top: 36px;
        padding: 16px;
    }

    .booking-form {
        padding: 18px;
    }

    .form-row {
        grid-template-columns: 1fr;
    }
}
</style>
