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
const datumFelirat = computed(() => {
    const [ev, honap, nap] = maiDatum.value.split("-").map(Number);
    return new Intl.DateTimeFormat("hu-HU", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(new Date(ev, honap - 1, nap));
});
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
    <div class="dashboard-shell">
        <aside class="sidebar">
            <a class="brand" href="#attekintes" aria-label="Harmónia hotel áttekintés">
                <span class="brand-mark">H</span>
                <span class="brand-copy">
                    <strong>HARMÓNIA</strong>
                    <small>RECEPCIÓ</small>
                </span>
            </a>

            <nav class="sidebar-nav" aria-label="Fő navigáció">
                <a class="sidebar-link" href="#attekintes">
                    <span>Áttekintés</span>
                </a>
                <a class="sidebar-link" href="#szobak">
                    <span>Szobák</span>
                </a>
                <a class="sidebar-link" href="#aktiv-foglalasok">
                    <span>Foglalások</span>
                </a>
            </nav>
        </aside>

        <div class="dashboard-main">
            <header class="topbar">
                <div>
                    <p class="topbar-kicker">HARMÓNIA HOTEL</p>
                    <p class="topbar-title">Recepciós munkaterület</p>
                </div>
                <a href="#foglalas" class="topbar-action">
                    <span aria-hidden="true">+</span>
                    Új foglalás
                </a>
            </header>

            <main id="attekintes" class="dashboard-content">
                <section class="welcome-row">
                    <div>
                        <p class="welcome-kicker">MAI ÁTTEKINTÉS</p>
                        <h1>Szállodai áttekintés</h1>
                        <p class="welcome-subtitle">Szobák, foglalások és mai elérhetőség.</p>
                    </div>
                    <div class="date-card">
                        <span class="date-card-label">MAI DÁTUM</span>
                        <strong>{{ datumFelirat }}</strong>
                    </div>
                </section>

                <section class="stats-grid" aria-label="Szállodai összesítés">
                    <article class="stat-card">
                        <div class="stat-card-top">
                            <span>Szobák összesen</span>
                        </div>
                        <strong class="stat-value">{{ szobaszam }}</strong>
                        <span class="stat-caption">A szálloda teljes kapacitása</span>
                    </article>
                    <article class="stat-card">
                        <div class="stat-card-top">
                            <span>Foglalások</span>
                        </div>
                        <strong class="stat-value">{{ foglalasSzam }}</strong>
                        <span class="stat-caption">Rögzített vendégfoglalás</span>
                    </article>
                    <article class="stat-card">
                        <div class="stat-card-top">
                            <span>Szabad szobák ma</span>
                        </div>
                        <strong class="stat-value">{{ szabadSzobak }}</strong>
                        <span class="stat-caption">Jelenleg nincs bennük vendég</span>
                    </article>
                </section>

                <div id="szobak" class="content-panel">
                    <Rooms @book-room="ujFoglalas" />
                </div>
                <div class="content-panel">
                    <AktivFoglalasok
                        @edit-reservation="foglalasModositasa"
                        @delete-reservation="foglalasTorlese"
                    />
                </div>
                <div ref="foglalasForm" class="content-panel booking-panel">
                    <Foglalas
                        :initial-room-number="kivalasztottSzoba"
                        :reservation-to-edit="modositandoFoglalas"
                        @reservation-added="kivalasztottSzoba = null"
                        @reservation-updated="modositandoFoglalas = null"
                        @edit-cancelled="modositandoFoglalas = null"
                    />
                </div>
                <footer class="dashboard-footer">
                    HARMÓNIA HOTEL <span>·</span> RECEPCIÓ
                </footer>
            </main>
        </div>
    </div>
</template>

<style scoped>
.dashboard-shell {
    display: grid;
    min-height: 100vh;
    grid-template-columns: minmax(0, 1fr);
    background: #f5f5f1;
}

.sidebar {
    position: sticky;
    top: 0;
    display: flex;
    min-height: 72px;
    align-items: center;
    gap: 30px;
    padding: 12px clamp(20px, 5vw, 72px);
    border-bottom: 1px solid #e3e4de;
    background: #fff;
    z-index: 5;
}

.brand {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 0 8px;
    color: #252b26;
    text-decoration: none;
}

.brand-mark {
    display: grid;
    width: 39px;
    height: 39px;
    place-items: center;
    border: 1px solid #345342;
    border-radius: 8px;
    background: #345342;
    color: white;
    font-family: Georgia, serif;
    font-size: 1.25rem;
}

.brand-copy {
    display: grid;
    gap: 3px;
}

.brand-copy strong {
    font-size: 0.79rem;
    letter-spacing: 0.14em;
}

.brand-copy small {
    color: #858a83;
    font-size: 0.56rem;
    letter-spacing: 0.13em;
}

.sidebar-nav {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
}

.sidebar-link {
    display: flex;
    min-height: 38px;
    align-items: center;
    gap: 0;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: 6px;
    color: #626a63;
    font-size: 0.75rem;
    text-decoration: none;
    transition: background 120ms ease, color 120ms ease;
}

.sidebar-link:hover {
    border-color: transparent;
    background: #eef2ed;
    color: #31503c;
}

.dashboard-main {
    min-width: 0;
}

.topbar {
    display: flex;
    min-height: 76px;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 0 clamp(20px, 4vw, 58px);
    border-bottom: 1px solid #e3e4de;
    background: #f5f5f1;
}

.topbar-kicker {
    margin: 0 0 4px;
    color: #7a8079;
    font-size: 0.58rem;
    font-weight: 700;
    letter-spacing: 0.15em;
}

.topbar-title {
    margin: 0;
    color: #394039;
    font-size: 0.85rem;
    font-weight: 600;
}

.topbar-action {
    display: inline-flex;
    min-height: 39px;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 15px;
    border: 1px solid #345342;
    border-radius: 7px;
    background: #345342;
    color: #fff;
    font-size: 0.73rem;
    font-weight: 700;
    text-decoration: none;
    transition: background 160ms ease, transform 160ms ease;
}

.topbar-action:hover {
    transform: translateY(-1px);
    background: #284335;
}

.topbar-action span {
    font-size: 1.15rem;
    line-height: 1;
}

.dashboard-content {
    display: grid;
    width: min(100%, 1280px);
    gap: 18px;
    margin: 0 auto;
    padding: 28px clamp(20px, 4vw, 58px) 25px;
}

.welcome-row {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 18px;
    padding: 4px 0 3px;
}

.welcome-kicker {
    margin: 0 0 8px;
    color: #61745f;
    font-size: 0.61rem;
    font-weight: 700;
    letter-spacing: 0.17em;
}

.welcome-row h1 {
    margin: 0;
    color: #292e29;
    font-size: clamp(1.65rem, 3vw, 2.2rem);
    font-weight: 600;
    letter-spacing: -0.045em;
}

.welcome-row h1 span {
    color: #52715a;
}

.welcome-subtitle {
    margin: 8px 0 0;
    color: #747b74;
    font-size: 0.78rem;
}

.date-card {
    display: grid;
    min-width: 200px;
    gap: 6px;
    padding: 11px 15px;
    border: 1px solid #e2e4dd;
    border-radius: 7px;
    background: #fff;
    text-align: right;
}

.date-card-label {
    color: #61745f;
    font-size: 0.58rem;
    font-weight: 700;
    letter-spacing: 0.15em;
}

.date-card strong {
    color: #414841;
    font-size: 0.75rem;
    font-weight: 550;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 13px;
}

.stat-card {
    position: relative;
    min-height: 123px;
    overflow: hidden;
    padding: 16px 18px;
    border: 1px solid #e2e4dd;
    border-radius: 8px;
    background: #fff;
}

.stat-card::after {
    display: none;
}

.stat-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #7a8079;
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.01em;
}

.stat-value {
    display: block;
    margin-top: 8px;
    color: #2e342f;
    font-size: 2rem;
    font-weight: 650;
    letter-spacing: -0.06em;
    line-height: 1;
}

.stat-caption {
    display: block;
    margin-top: 6px;
    color: #7d827c;
    font-size: 0.66rem;
}

.content-panel {
    min-width: 0;
    padding: 21px;
    border: 1px solid #e2e4dd;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 2px 8px rgb(36 45 38 / 3%);
    scroll-margin-top: 18px;
}

.booking-panel {
    padding: 0;
    overflow: hidden;
}

.dashboard-footer {
    padding: 5px 0 0;
    color: #878c85;
    font-size: 0.56rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-align: right;
}

.dashboard-footer span {
    padding: 0 5px;
    color: #788b72;
}

@media (max-width: 850px) {
    .sidebar {
        gap: 14px;
        padding-right: 16px;
        padding-left: 16px;
    }

    .dashboard-content {
        padding-right: 20px;
        padding-left: 20px;
    }

    .stats-grid {
        gap: 9px;
    }

    .stat-card {
        padding: 14px;
    }
}

@media (max-width: 640px) {
    .sidebar {
        position: sticky;
        display: flex;
        min-height: auto;
        flex-wrap: wrap;
        gap: 10px;
        padding: 10px 14px;
        border-right: 0;
        border-bottom: 1px solid #e3e4de;
    }

    .brand {
        padding: 0;
    }

    .brand-mark {
        width: 32px;
        height: 32px;
    }

    .sidebar-nav {
        display: flex;
        flex-basis: 100%;
        gap: 5px;
        margin: 0;
        overflow-x: auto;
    }

    .sidebar-link {
        min-height: 36px;
        grid-template-columns: 17px auto;
        gap: 5px;
        padding: 0 8px;
        white-space: nowrap;
    }

    .topbar {
        min-height: 63px;
        padding: 0 16px;
    }

    .dashboard-content {
        gap: 16px;
        padding: 24px 14px;
    }

    .welcome-row {
        align-items: start;
        flex-direction: column;
    }

    .date-card {
        min-width: 0;
        width: 100%;
        grid-template-columns: auto 1fr;
        align-items: center;
        text-align: left;
    }

    .stats-grid {
        grid-template-columns: 1fr;
    }

    .stat-card {
        min-height: 102px;
    }

    .content-panel {
        padding: 14px;
    }

    .booking-panel {
        padding: 0;
    }
}
</style>