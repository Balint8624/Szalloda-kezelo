<script setup>
import { computed, ref } from "vue";
import { useToday } from "../composables/useToday.js";
import { useHotelStore } from "../state/store.js";

const emit = defineEmits(["book-room"]);
const hotelStore = useHotelStore();
const maiDatum = useToday();

const erkezes = ref("");
const tavozas = ref("");
const tipus = ref("");
const csakSzabad = ref(false);

const tipusok = computed(() => [
    ...new Set(hotelStore.szobak.map((szoba) => szoba.getTipus())),
]);

function szabad(szoba) {
    return !hotelStore.foglalasok.some((foglalas) =>
        foglalas.getSzobaszam() === szoba.getSzam()
        && (
            erkezes.value && tavozas.value
                ? foglalas.getErkezes() < tavozas.value
                    && foglalas.getTavozas() > erkezes.value
                : foglalas.getErkezes() <= maiDatum.value
                    && foglalas.getTavozas() > maiDatum.value
        )
    );
}

const szurtSzobak = computed(() => hotelStore.szobak.filter((szoba) => {
    const megfeleloTipus = !tipus.value || szoba.getTipus() === tipus.value;
    return megfeleloTipus && (!csakSzabad.value || szabad(szoba));
}));
</script>

<template>
    <section class="rooms-section" aria-labelledby="rooms-title">
        <div class="rooms-heading">
            <p class="eyebrow">Áttekintés</p>
            <h2 id="rooms-title">Szobák elérhetősége</h2>
            <p>Válasszon időszakot a pontos foglaltság megtekintéséhez.</p>
        </div>

        <div class="room-filters">
            <label>
                <span>Érkezés</span>
                <input v-model="erkezes" type="date">
            </label>
            <label>
                <span>Távozás</span>
                <input v-model="tavozas" type="date" :min="erkezes || undefined">
            </label>
            <label>
                <span>Szobatípus</span>
                <select v-model="tipus">
                    <option value="">Mindegyik</option>
                    <option v-for="szobatipus in tipusok" :key="szobatipus" :value="szobatipus">
                        {{ szobatipus }}
                    </option>
                </select>
            </label>
            <label class="available-filter">
                <input v-model="csakSzabad" type="checkbox">
                <span>Csak szabad szobák</span>
            </label>
        </div>

        <div v-if="szurtSzobak.length" class="room-grid">
            <article
                v-for="szoba in szurtSzobak"
                :key="szoba.getSzam()"
                class="room-card"
                :class="{ occupied: !szabad(szoba) }"
            >
                <div class="room-card-top">
                    <span class="room-status" :class="{ occupied: !szabad(szoba) }">
                        {{ szabad(szoba) ? "● Szabad" : "● Foglalt" }}
                    </span>
                </div>
                <p class="room-type">{{ szoba.getTipus() }}</p>
                <h3>{{ szoba.getSzam() }}. szoba</h3>
                <div class="room-details">
                    <span>{{ szoba.getFerohely() }} fő</span>
                    <span>{{ szoba.getAr().toLocaleString("hu-HU") }} Ft / éj</span>
                </div>
                <button
                    class="book-room-button"
                    type="button"
                    :disabled="!szabad(szoba)"
                    @click="emit('book-room', szoba.getSzam())"
                >
                    Szoba foglalása
                </button>
            </article>
        </div>
        <p v-else class="empty-rooms">Nincs a szűrésnek megfelelő szoba.</p>
    </section>
</template>

<style scoped>
.rooms-section {
    max-width: 1200px;
    margin: 0 auto;
}

.rooms-heading {
    margin-bottom: 24px;
}

.rooms-heading h2 {
    margin: 0 0 8px;
    color: #173f36;
    font-size: 1.8rem;
}

.rooms-heading > p:last-child {
    margin: 0;
    color: #71817c;
    font-size: 0.95rem;
}

.eyebrow,
.room-type {
    color: #bf813c;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.eyebrow {
    margin: 0 0 8px;
}

.room-filters {
    display: grid;
    grid-template-columns: repeat(3, minmax(150px, 1fr)) auto;
    gap: 16px;
    align-items: end;
    margin-bottom: 24px;
    padding: 18px;
    border: 1px solid #e1e9e5;
    border-radius: 14px;
    background: white;
}

.room-filters label:not(.available-filter) {
    display: grid;
    gap: 6px;
    color: #52635d;
    font-size: 0.8rem;
    font-weight: 600;
}

.room-filters input[type="date"],
.room-filters select {
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border: 1px solid #dce5e0;
    border-radius: 7px;
    background: #fff;
    color: #25443d;
}

.available-filter {
    display: flex;
    align-items: center;
    gap: 8px;
    padding-bottom: 11px;
    color: #52635d;
    font-size: 0.82rem;
    white-space: nowrap;
}

.room-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
}

.room-card {
    min-width: 0;
    padding: 14px;
    border: 1px solid #e1e9e5;
    border-top: 3px solid #329477;
    border-radius: 13px;
    background: white;
    box-shadow: 0 3px 12px rgb(23 63 54 / 5%);
}

.room-card.occupied {
    border-top-color: #c65a52;
}

.room-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}

.room-status {
    padding: 5px 8px;
    border-radius: 20px;
    background: #e2f3eb;
    color: #27775e;
    font-size: 0.68rem;
}

.room-status.occupied {
    background: #f9e9e6;
    color: #a64c3c;
}

.room-type {
    margin: 0 0 3px;
}

.room-card h3 {
    margin: 0 0 14px;
    color: #263d36;
    font-size: 1.05rem;
}

.room-details {
    display: flex;
    justify-content: space-between;
    gap: 6px;
    margin-bottom: 13px;
    color: #71817c;
    font-size: 0.72rem;
}

.book-room-button {
    width: 100%;
    padding: 9px;
    border: 0;
    border-radius: 6px;
    background: #205e50;
    color: white;
    font-size: 0.8rem;
}

.book-room-button:hover:not(:disabled) {
    background: #174b40;
}

.book-room-button:disabled {
    cursor: not-allowed;
    opacity: 0.55;
}

.empty-rooms {
    padding: 22px;
    border-radius: 10px;
    background: white;
    color: #71817c;
    text-align: center;
}

@media (max-width: 850px) {
    .room-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .room-filters {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 520px) {
    .room-grid,
    .room-filters {
        grid-template-columns: 1fr;
    }
}

.rooms-section {
    max-width: none;
    margin: 0;
}

.rooms-section .rooms-heading {
    margin-bottom: 18px;
}

.rooms-section .rooms-heading h2 {
    margin-bottom: 5px;
    color: #2e342e;
    font-family: inherit;
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: -0.035em;
}

.rooms-section .rooms-heading > p:last-child {
    color: #777e77;
    font-size: 0.75rem;
}

.rooms-section .eyebrow,
.rooms-section .room-type {
    color: #687e68;
    font-size: 0.6rem;
    letter-spacing: 0.13em;
}

.rooms-section .room-filters {
    grid-template-columns: repeat(3, minmax(130px, 1fr)) auto;
    gap: 11px;
    margin-bottom: 16px;
    padding: 13px;
    border: 1px solid #e3e5de;
    border-radius: 7px;
    background: #f8f8f5;
}

.rooms-section .room-filters label:not(.available-filter) {
    gap: 5px;
    color: #5f665f;
    font-size: 0.68rem;
}

.rooms-section .room-filters input[type="date"],
.rooms-section .room-filters select {
    min-height: 36px;
    padding: 7px 9px;
    border-color: #d7dad3;
    border-radius: 5px;
    background: #fff;
    color: #313831;
    color-scheme: light;
    font-size: 0.72rem;
}

.rooms-section .available-filter {
    gap: 7px;
    padding-bottom: 9px;
    color: #5f665f;
    font-size: 0.68rem;
}

.rooms-section .available-filter input {
    accent-color: #4c6a51;
}

.rooms-section .room-grid {
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 11px;
}

.rooms-section .room-card {
    padding: 14px;
    border: 1px solid #e3e5de;
    border-top: 2px solid #6b856b;
    border-radius: 7px;
    background: #fff;
    box-shadow: none;
    transition: border-color 160ms ease, transform 160ms ease;
}

.rooms-section .room-card:hover {
    transform: translateY(-2px);
    border-color: #b9c3b6;
}

.rooms-section .room-card.occupied {
    border-top-color: #c56e67;
}

.rooms-section .room-card-top {
    justify-content: flex-end;
    margin-bottom: 16px;
}

.rooms-section .room-status {
    padding: 5px 8px;
    border-radius: 5px;
    background: #edf3e9;
    color: #4a694d;
    font-size: 0.61rem;
    font-weight: 600;
}

.rooms-section .room-status.occupied {
    background: #f8eeeb;
    color: #a8514a;
}

.rooms-section .room-type {
    margin-bottom: 4px;
    color: #687e68;
}

.rooms-section .room-card h3 {
    margin-bottom: 13px;
    color: #303630;
    font-family: inherit;
    font-size: 0.94rem;
    font-weight: 650;
}

.rooms-section .room-details {
    margin-bottom: 14px;
    color: #737a73;
    font-size: 0.67rem;
}

.rooms-section .book-room-button {
    padding: 9px;
    border: 1px solid #345342;
    border-radius: 5px;
    background: #345342;
    color: #fff;
    font-size: 0.7rem;
    font-weight: 600;
    transition: background 160ms ease, border-color 160ms ease;
}

.rooms-section .book-room-button:hover:not(:disabled) {
    border-color: #284335;
    background: #284335;
}

.rooms-section .book-room-button:disabled {
    border-color: #e4e5e0;
    background: #eeefec;
    color: #777c75;
    opacity: 1;
}

.rooms-section .empty-rooms {
    padding: 24px;
    border: 1px dashed #d4d8d0;
    border-radius: 7px;
    background: #f8f8f5;
    color: #737a73;
}

@media (max-width: 850px) {
    .rooms-section .room-filters {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 520px) {
    .rooms-section .room-grid,
    .rooms-section .room-filters {
        grid-template-columns: 1fr;
    }
}
</style>
