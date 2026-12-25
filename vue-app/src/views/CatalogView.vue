<script setup>
import { reactive, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';

import PageSection from '../components/PageSection.vue';
import FilterBar from '../components/FilterBar.vue';
import ItemList from '../components/ItemList.vue';

import { useCatalogStore } from '../stores/catalog.js';
import { useInvestmentsStore } from '../stores/collection.js';

const router = useRouter();

const catalogStore = useCatalogStore();
const investmentsStore = useInvestmentsStore();

const {
    projects,
    categories,
    isLoading,
    error
} = storeToRefs(catalogStore);

const { bookmarkIds } = storeToRefs(investmentsStore);

const filters = reactive({
    searchQuery: '',
    category: 'all',
    sortBy: 'default',
    onlyActive: false
});

function resetFilters() {
    filters.searchQuery = '';
    filters.category = 'all';
    filters.sortBy = 'default';
    filters.onlyActive = false;
}

function getProgress(project) {
    return project.goalAmount > 0
        ? project.currentAmount / project.goalAmount * 100
        : 0;
}

const filteredAndSortedItems = computed(() => {
    let result = [...projects.value];

    const query = filters.searchQuery.toLowerCase();

    result = result.filter(project =>
        project.title.toLowerCase().includes(query)
    );

    if (filters.category !== 'all') {
        result = result.filter(project =>
            project.category === filters.category
        );
    }

    if (filters.onlyActive) {
        result = result.filter(project =>
            !project.isCompleted
        );
    }

    switch (filters.sortBy) {
        case 'progress-desc':
            result.sort((a, b) =>
                getProgress(b) - getProgress(a)
            );
            break;

        case 'progress-asc':
            result.sort((a, b) =>
                getProgress(a) - getProgress(b)
            );
            break;

        case 'backers-desc':
            result.sort((a, b) =>
                b.backersCount - a.backersCount
            );
            break;

        case 'backers-asc':
            result.sort((a, b) =>
                a.backersCount - b.backersCount
            );
            break;
    }

    return result;
});

function openCheckout(id) {
    router.push({
        name: 'checkout',
        query: { projectId: id }
    });
}
</script>

<template>
    <PageSection>
        <template #header>
            <h1>Каталог проектов</h1>
        </template>

        <p v-if="isLoading">
            Загрузка проектов...
        </p>

        <p v-else-if="error">
            {{ error }}
        </p>

        <template v-else>
            <FilterBar
                :categories="categories"
                v-model:searchQuery="filters.searchQuery"
                v-model:category="filters.category"
                v-model:sortBy="filters.sortBy"
                v-model:onlyActive="filters.onlyActive"
                @reset="resetFilters"
            />

            <ItemList
                :items="filteredAndSortedItems"
                :bookmark-ids="bookmarkIds"
                @back-project="openCheckout"
                @toggle-bookmark="investmentsStore.toggleBookmark"
                @reset="resetFilters"
            />
        </template>

        <template #footer>
            <p>
                Найдено проектов:
                {{ filteredAndSortedItems.length }}
                из {{ projects.length }}
            </p>
        </template>
    </PageSection>
</template>