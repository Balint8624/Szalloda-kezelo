<script setup>

</script>

<template>
    <header>
        <nav class="navbar navhatter bg-body-tertiary">
            <div class="container-fluid d-flex justify-content-between">
                <div>
                    <a class="navbar-brand">Harmónia</a>
                </div>
                
                <div class="py-2  d-flex gap-4">
                    <a href="">Szobák</a>
                    <a href="">Foglalások</a>
                    <a href="" class="ujFoglalas">+ Új Foglalás</a>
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
                    <p class="fs-1">8</p>
                    <p>szoba</p>
                </div>

                <div class="p-3 text-center border-end">
                    <p class="fs-1">5</p>
                    <p>foglalás</p>
                </div>

                <div class="p-3 text-center">
                    <p class="fs-1">8</p>
                    <p>szabad <br>most</p>
                </div>
            </div>
        </div>
    </header>

    <main class="p-5">
        <p class="attekintes fs-6">áttekintés</p>
        <h2>Szobák elérhetősége</h2>
        <p class="fs-6">Válasszon időszakot a pontos foglaltság megtekintéséhez</p>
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

.attekintes {
    font-variant: small-caps;
    font-weight: bold;
}

</style>