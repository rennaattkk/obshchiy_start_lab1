<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute, useRouter } from 'vue-router';

import PageSection from '../components/PageSection.vue';
import ItemList from '../components/ItemList.vue';

import { useInvestmentsStore } from '../stores/collection.js';

const route = useRoute();
const router = useRouter();

const investmentsStore = useInvestmentsStore();

const {
    transactions,
    totalInvestment,
    investmentCount,
    bookmarkIds,
    bookmarksCount,
    bookmarkedProjects
} = storeToRefs(investmentsStore);

const showBookmarks = ref(false);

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
            <h1>Мои инвестиции</h1>
        </template>

        <p v-if="route.query.success === '1'" class="success">
            Демонстрационный перевод успешно выполнен!
        </p>

        <section class="bookmarks">
            <h2>
                Отслеживаемые проекты: {{ bookmarksCount }}
            </h2>

            <button
                type="button"
                @click="showBookmarks = !showBookmarks"
            >
                {{ showBookmarks
                    ? 'Скрыть проекты'
                    : 'Показать проекты' }}
            </button>

            <button
                v-if="bookmarksCount > 0"
                type="button"
                @click="investmentsStore.clearBookmarks"
            >
                Очистить список
            </button>

            <div v-show="showBookmarks">
                <ItemList
                    v-if="bookmarkedProjects.length > 0"
                    :items="bookmarkedProjects"
                    :bookmark-ids="bookmarkIds"
                    @back-project="openCheckout"
                    @toggle-bookmark="investmentsStore.toggleBookmark"
                />

                <p v-else>
                    Пока нет отслеживаемых проектов.
                </p>
            </div>
        </section>

        <h2>
            Общая сумма инвестиций:
            {{ totalInvestment.toLocaleString('ru-RU') }} ₽
        </h2>

        <p>Количество переводов: {{ investmentCount }}</p>

        <p v-if="!transactions.length">
            Инвестиций пока нет.
        </p>

        <div
            v-for="transaction in transactions"
            :key="transaction.id"
        >
            <p>
                <RouterLink
                    :to="{
                        name: 'detail',
                        params: { id: transaction.projectId }
                    }"
                >
                    Проект № {{ transaction.projectId }}
                </RouterLink>

                — {{ Number(transaction.amount).toLocaleString('ru-RU') }} ₽
            </p>
        </div>
    </PageSection>
</template>

<style scoped>
.bookmarks {
    margin-bottom: 30px;
    padding: 20px;
    background: white;
    border-radius: 12px;
    border: 1px solid #dedede;
}

.bookmarks > button {
    margin-bottom: 20px;
    margin-right: 12px;
    padding: 10px 16px;
    background: #205443;
    color: white;
    border: none;
    border-radius: 6px;
    font: inherit;
    cursor: pointer;
}

.success {
    padding: 16px;
    background: #e4f0e9;
    color: #205443;
    border-radius: 8px;
}
</style>