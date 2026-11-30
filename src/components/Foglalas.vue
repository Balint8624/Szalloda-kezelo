<script setup>
import { computed, ref, watch } from "vue";
import { useHotelStore } from "../state/store.js";

const props = defineProps({
    initialRoomNumber: {
        type: Number,
        default: null,
    },
    reservationToEdit: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits(["reservation-added", "reservation-updated", "edit-cancelled"]);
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
        if (roomNumber !== null) {
            szobaszam.value = String(roomNumber);
            hiba.value = "";
            siker.value = "";
        }
    },
    { immediate: true }
);

function uritUrlap() {
    nev.value = "";
    szobaszam.value = "";
    vendegszam.value = 1;
    erkezes.value = "";
    tavozas.value = "";
    hiba.value = "";
    siker.value = "";
}

watch(
    () => props.reservationToEdit,
    (foglalas) => {
        if (!foglalas) {
            uritUrlap();
            return;
        }

        nev.value = foglalas.getNev();
        szobaszam.value = String(foglalas.getSzobaszam());
        vendegszam.value = foglalas.getVedegszam();
        erkezes.value = foglalas.getErkezes();
        tavozas.value = foglalas.getTavozas();
        hiba.value = "";
        siker.value = "";
    },
    { immediate: true }
);

function rogzitFoglalast() {
    hiba.value = "";
    siker.value = "";

    if (!nev.value.trim()) {
        hiba.value = "Adja meg a vendég nevét.";
        return;
    }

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
        foglalas.getId() !== props.reservationToEdit?.getId()
        && foglalas.getSzobaszam() === valasztottSzoba.value.getSzam()
        && foglalas.getErkezes() < tavozas.value
        && foglalas.getTavozas() > erkezes.value
    );

    if (utkozoFoglalas) {
        hiba.value = "A szoba ebben az időszakban már foglalt.";
        return;
    }

    const adatok = [
        nev.value.trim(),
        valasztottSzoba.value.getSzam(),
        erkezes.value,
        tavozas.value,
        Number(vendegszam.value),
    ];

    if (props.reservationToEdit) {
        const sikeresModositas = hotelStore.modositFoglalast(
            props.reservationToEdit.getId(),
            ...adatok
        );
        if (!sikeresModositas) {
            hiba.value = "A módosítani kívánt foglalás már nem található.";
            return;
        }
        emit("reservation-updated");
        return;
    }

    const id = hotelStore.foglalasok.reduce(
        (legnagyobbId, foglalas) => Math.max(legnagyobbId, foglalas.getId()),
        0
    ) + 1;
    hotelStore.hozzaadFoglalast(id, ...adatok);
    uritUrlap();
    siker.value = "A foglalást sikeresen rögzítettük.";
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
            <h2 id="booking-title">{{ reservationToEdit ? "Foglalás módosítása" : "Új foglalás" }}</h2>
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

            <div class="form-actions">
                <button type="submit" class="submit-booking">
                    {{ reservationToEdit ? "Módosítás mentése" : "✓ Foglalás rögzítése" }}
                </button>
                <button
                    v-if="reservationToEdit"
                    type="button"
                    class="cancel-edit"
                    @click="emit('edit-cancelled')"
                >
                    Mégse
                </button>
            </div>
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

.form-actions {
    display: flex;
    gap: 10px;
}

.form-actions button {
    flex: 1;
}

.cancel-edit {
    min-height: 42px;
    border: 1px solid #dce5e0;
    border-radius: 6px;
    background: white;
    color: #52635d;
    font-size: 0.85rem;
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

.booking-section {
    grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
    gap: 30px;
    max-width: none;
    margin: 0;
    padding: 22px;
    border-radius: 0;
    background: transparent;
}

.booking-section .eyebrow {
    color: #687e68;
    font-size: 0.6rem;
    letter-spacing: 0.13em;
}

.booking-section .booking-intro h2 {
    max-width: 360px;
    margin: 0 0 12px;
    color: #2e342e;
    font-family: inherit;
    font-size: clamp(1.45rem, 2.5vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.045em;
}

.booking-section .booking-description,
.booking-section .form-hint {
    color: #777e77;
    font-size: 0.75rem;
}

.booking-section .booking-intro ul {
    gap: 10px;
    margin-top: 20px;
    color: #555d55;
    font-size: 0.72rem;
}

.booking-section .booking-intro li::before {
    color: #52715a;
}

.booking-section .booking-form {
    gap: 12px;
    padding: 18px;
    border: 1px solid #e3e5de;
    border-radius: 7px;
    background: #f8f8f5;
    box-shadow: none;
}

.booking-section .booking-form h2 {
    margin: -7px 0 0;
    color: #2e342e;
    font-family: inherit;
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: -0.035em;
}

.booking-section .form-hint {
    margin: -7px 0 1px;
}

.booking-section .booking-form label {
    gap: 5px;
    color: #5f665f;
    font-size: 0.68rem;
}

.booking-section .booking-form input,
.booking-section .booking-form select {
    min-height: 37px;
    padding: 7px 9px;
    border-color: #d7dad3;
    border-radius: 5px;
    background: #fff;
    color: #313831;
    color-scheme: light;
    font-size: 0.74rem;
}

.booking-section .booking-form input::placeholder {
    color: #8a9089;
}

.booking-section .form-row {
    gap: 11px;
}

.booking-section .form-message {
    font-size: 0.72rem;
}

.booking-section .form-message.error {
    color: #a8514a;
}

.booking-section .form-message.success {
    color: #4a694d;
}

.booking-section .form-actions {
    gap: 8px;
    margin-top: 2px;
}

.booking-section .form-actions button {
    min-height: 39px;
    border-radius: 6px;
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
    transition: background 150ms ease, border-color 150ms ease, transform 150ms ease;
}

.booking-section .submit-booking {
    border: 1px solid #345342;
    background: #345342;
    color: #fff;
}

.booking-section .submit-booking:hover {
    transform: translateY(-1px);
    background: #284335;
}

.booking-section .cancel-edit {
    border: 1px solid #d6d9d2;
    background: #fff;
    color: #555d55;
}

.booking-section .cancel-edit:hover {
    border-color: #aeb8ac;
    background: #f1f3ee;
}

@media (max-width: 760px) {
    .booking-section {
        grid-template-columns: 1fr;
        gap: 22px;
        padding: 18px;
    }
}

@media (max-width: 480px) {
    .booking-section {
        margin-top: 0;
        padding: 14px;
    }

    .booking-section .booking-form {
        padding: 15px;
    }
}
</style>
