import { computed, onMounted, onUnmounted, ref } from "vue";

export function useToday() {
    const now = ref(new Date());
    let intervalId;

    onMounted(() => {
        intervalId = window.setInterval(() => {
            now.value = new Date();
        }, 60_000);
    });

    onUnmounted(() => {
        window.clearInterval(intervalId);
    });

    return computed(() => {
        const ev = now.value.getFullYear();
        const honap = String(now.value.getMonth() + 1).padStart(2, "0");
        const nap = String(now.value.getDate()).padStart(2, "0");
        return `${ev}-${honap}-${nap}`;
    });
}
