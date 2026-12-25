<script setup>
import ProjectCard from './ProjectCard.vue';

const emit = defineEmits([
    'back-project',
    'toggle-bookmark',
    'reset'
]);

defineProps({
    items: {
        type: Array,
        required: true
    },
    bookmarkIds: {
    type: Array,
    default: () => []
    }
});
</script>

<template>
    <div v-if="items.length > 0" class="item-list">
        <ProjectCard
            v-for="item in items"
            :key="item.id"
            :title="item.title"
            :category="item.category"
            :goal-amount="item.goalAmount"
            :current-amount="item.currentAmount"
            :backers-count="item.backersCount"
            :is-completed="item.isCompleted"
            :description="item.description"
            :image-url="item.imageUrl"
            :image-alt="item.imageAlt"
            :id="item.id"
            :is-bookmarked="bookmarkIds.includes(item.id)"
            @back-project="emit('back-project', $event)"
            @toggle-bookmark="emit('toggle-bookmark', $event)"
        />
    </div>
        <div v-else class="empty-state">
        <h2>По вашему запросу ничего не найдено</h2>

        <p>Попробуйте изменить параметры поиска.</p>

        <button
            type="button"
            @click="emit('reset')"
        >
            Сбросить фильтры
        </button>
    </div>
</template>

<style lang="scss" scoped>
.item-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;

    @media (max-width: 900px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
}
.empty-state {
    padding: 48px 20px;
    background: white;
    border: 1px solid #dedede;
    border-radius: 12px;
    text-align: center;

    button {
        padding: 12px 20px;
        background: #205443;
        color: white;
        border: none;
        border-radius: 6px;
        font: inherit;
        cursor: pointer;
    }
}
</style>