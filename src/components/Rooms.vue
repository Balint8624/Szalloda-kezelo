<script setup>

</script>

<template>
    <section>
        <div class="container">
            <div class="card room-card shadow-sm">
                <div class="card-body p-2">

                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <div class="room-icon"></div>
                        <span class="room-status">● Szabad</span>
                    </div>

                    <div class="room-type mb-1">EGYÁGYAS</div>

                    <h6 class="mb-2">101. szoba</h6>

                    <div class="d-flex justify-content-between align-items-center text-secondary mb-2"
                        style="font-size: 9px;">
                        <span>{{ }} fő</span>
                        <span>{{ }} Ft / éj</span>
                    </div>

                    <a href="#" class="btn btn-sm w-100">
                        Szoba foglalása
                    </a>

                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>

.room-card {
    width: 200px;
    border: 1px solid #dce8e2;
    border-top: 3px solid #27866d;
    border-radius: 12px;
}

.room-icon {
    width: 30px;
    height: 30px;
    background: #e8f2ef;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.room-status {
    background: #e2f3eb;
    color: #27775e;
    font-size: 9px;
    border-radius: 20px;
    padding: 5px 8px;
}

.room-type {
    color: #d68a35;
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 1px;
}

.room-card .btn {
    background: #205e50;
    color: white;
    font-size: 11px;
}

.room-card .btn:hover {
    background: #174b40;
    color: white;
}

</style>