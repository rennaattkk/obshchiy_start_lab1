<script setup>
import { computed } from 'vue';
import BaseButton from './BaseButton.vue';
import ProgressBar from './ProgressBar.vue';

const emit = defineEmits([
    'back-project',
    'toggle-bookmark'
]);

const props = defineProps({
    title: { type: String, required: true },
    category: { type: String, required: true },
    goalAmount: { type: Number, required: true },
    currentAmount: { type: Number, required: true },
    backersCount: { type: Number, required: true },
    isCompleted: { type: Boolean, required: true },

    description: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    imageAlt: { type: String, default: '' },
    id: {
        type: Number,
        required: true
    },
    isBookmarked: {
        type: Boolean,
        default: false
    },
});

const progressPercent = computed(() => {
    return props.goalAmount > 0
        ? Math.min(100, props.currentAmount / props.goalAmount * 100)
        : 0;
});

function formatMoney(value) {
    return value.toLocaleString('ru-RU') + ' ₽';
}
</script>

<template>
    <article
        class="project-card"
        :class="{ 'project-card_completed': isCompleted }"
    >
        <img
            v-if="imageUrl"
            class="project-card__image"
            :src="imageUrl"
            :alt="imageAlt"
        />

        <span
            v-if="isCompleted"
            class="project-card__badge"
        >
            Сбор завершён
        </span>

        <h2>
            <RouterLink
                class="project-card__link"
                :to="{
                    name: 'detail',
                    params: { id: id }
                }"
            >
                {{ title }}
            </RouterLink>
        </h2>

        <p class="project-card__category">
            {{ category }}
        </p>

        <p>{{ description }}</p>

        <div class="project-card__amounts">
            <span>Собрано {{ formatMoney(currentAmount) }}</span>
            <span>Цель {{ formatMoney(goalAmount) }}</span>
        </div>

        <ProgressBar :progress-percent="progressPercent" />

        <p>Инвесторов: {{ backersCount }}</p>

        <BaseButton
            :disabled="isCompleted"
            @click="emit('back-project', id)"
        >
            Инвестировать
        </BaseButton>

        <button
            type="button"
            class="project-card__bookmark"
            @click.stop="emit('toggle-bookmark', id)"
        >
            {{ isBookmarked ? 'В отслеживаемых ✓' : 'Отслеживать' }}
        </button>
    </article>
</template>

<style lang="scss" scoped>
.project-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: white;
    padding: 16px;
    border: 1px solid #deded5;
    border-radius: 12px;

    h2, p {
        margin: 0;
    }

    &__image {
        width: 100%;
        height: 210px;
        object-fit: cover;
        border-radius: 8px;
    }

    &__category {
        color: #64736a;
        font-size: 14px;
    }

    &__amounts {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        font-size: 13px;
    }

    &__badge {
    position: static;
    display: inline-block;
    align-self: flex-start;
    padding: 5px 10px;
    border-radius: 5px;
    background: #205443;
    color: white;
    font-size: 13px;
    }

    &_completed {
        border-color: #205443;
    }

    .base-button {
        align-self: flex-start;
        margin-top: auto;
    }
}
.project-card__bookmark {
    padding: 10px 16px;
    background: white;
    color: #205443;
    border: 1px solid #205443;
    border-radius: 6px;
    font: inherit;
    cursor: pointer;

    &:hover {
        background: #e6eee8;
    }
}
.project-card__link {
    color: inherit;
    text-decoration: none;
}

.project-card__link:hover {
    color: #205443;
    text-decoration: underline;
}
</style>