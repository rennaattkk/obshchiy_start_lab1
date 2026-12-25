<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';

import PageSection from '../components/PageSection.vue';
import ItemList from '../components/ItemList.vue';

import { useCatalogStore } from '../stores/catalog.js';
import { useInvestmentsStore } from '../stores/collection.js';

const router = useRouter();

const catalogStore = useCatalogStore();
const investmentsStore = useInvestmentsStore();

const { projects } = storeToRefs(catalogStore);
const { bookmarkIds } = storeToRefs(investmentsStore);

const popularProjects = computed(() => {
    return [...projects.value]
        .sort((a, b) => b.backersCount - a.backersCount)
        .slice(0, 3);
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
            <h1>Главная</h1>
        </template>

        <h2>Поддержите проект, который вам близок</h2>

        <p>
            Выбирайте интересные проекты и помогайте
            их авторам собрать средства на запуск.
        </p>

        <RouterLink to="/catalog">
            Перейти в каталог
        </RouterLink>

        <img
            class="page-image"
            src="/images/team.jpg"
            alt="Команда проекта"
        />

        <h2>Популярные проекты</h2>

        <ItemList
            :items="popularProjects"
            :bookmark-ids="bookmarkIds"
            @back-project="openCheckout"
            @toggle-bookmark="investmentsStore.toggleBookmark"
        />
    </PageSection>
</template>