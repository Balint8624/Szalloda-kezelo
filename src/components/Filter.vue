<script setup>

</script>

<template>
    <section>
        <div class="container">
            <p class="attekintes fs-6">áttekintés</p>
            <h2>Szobák elérhetősége</h2>
            <p class="fs-6">Válasszon időszakot a pontos foglaltság megtekintéséhez</p>


            <div class="d-flex justify-content-around szuresHatter mb-5">
                <div class="form-field">
                    <label  class="form-label szuresSzoveg">Érkezés:</label>
                    <div class="form-control form-adorn max-w-100" style="inline-size: 16rem;">
                        <input type="text" class="form-ghost"
                            data-bs-toggle="datepicker" data-bs-toggle-element="#datepickerToggleButton"
                            data-bs-show-on-focus="false" data-bs-locale="en-GB" aria-describedby="datepickerToggleHelp"
                            autocomplete="off" placeholder="DD/MM/YYYY">
                        <button type="button" class="btn-icon" id="datepickerToggleButton" aria-label="Choose departure date">
      <svg class="bi" width="16" height="16" aria-hidden="true"><use href="#calendar-week" /></svg>
    </button>
                    </div>
                </div>

                <div class="form-field">
                    <label  class="form-label szuresSzoveg">Távozás:</label>
                    <div class="form-control form-adorn max-w-100" style="inline-size: 16rem;">
                        <input type="text" class="form-ghost"
                            data-bs-toggle="datepicker" data-bs-toggle-element="#datepickerToggleButton"
                            data-bs-show-on-focus="false" data-bs-locale="en-GB" aria-describedby="datepickerToggleHelp"
                            autocomplete="off" placeholder="DD/MM/YYYY">
                        <button type="button" class="btn-icon" id="datepickerToggleButton" aria-label="Choose departure date">
      <svg class="bi" width="16" height="16" aria-hidden="true"><use href="#calendar-week" /></svg>
    </button>
                    </div>
                </div>

                <div>

                </div>

                <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" role="switch">
                    <label class="form-check-label szuresSzoveg">Csak szabad szobák</label>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.attekintes {
    font-variant: small-caps;
    font-weight: bold;
}

.szuresSzoveg {
    color: #25443d;
}

.szuresHatter {
    border: #d3d3d3 1px solid;
    border-radius: 20px;
    padding: 30px;
}

</style>