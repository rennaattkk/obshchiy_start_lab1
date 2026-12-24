<script setup>
import ProjectCard from './ProjectCard.vue';

const emit = defineEmits(['invest']);

defineProps({
    items: {
        type: Array,
        required: true
    }
});
</script>

<template>
    <div class="item-list">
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
            @invest="emit('invest', item.id)"
        />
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
</style>