<script setup>
defineProps({
    progressPercent: {
        type: Number,
        required: true
    }
});
</script>

<template>
    <div class="progress-bar">
        <div
            class="progress-bar__fill"
            :style="{ width: progressPercent + '%' }"
        ></div>
    </div>
</template>

<style lang="scss" scoped>
.progress-bar {
    width: 100%;
    height: 8px;
    background: #e2e2e2;
    border-radius: 6px;
    overflow: hidden;

    &__fill {
        height: 100%;
        background: #205443;
        border-radius: 6px;
    }
}
</style>