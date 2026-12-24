<script setup>
defineProps({
    variant: {
        type: String,
        default: 'primary'
    },
    disabled: {
        type: Boolean,
        default: false
    }
});
</script>

<template>
    <button
        type="button"
        class="base-button"
        :class="'base-button_' + variant"
        :disabled="disabled"
    >
        <slot></slot>
    </button>
</template>

<style lang="scss" scoped>
.base-button {
    padding: 10px 16px;
    border: none;
    border-radius: 6px;
    font: inherit;
    cursor: pointer;

    &_primary {
        background: #205443;
        color: white;
    }

    &_secondary {
        background: #e5e9e6;
        color: #205443;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
}
</style>