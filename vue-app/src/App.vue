<script setup>
import {
    ref,
    reactive,
    computed,
    watch,
    onMounted,
    onUnmounted
} from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import PageSection from './components/PageSection.vue';
import ItemList from './components/ItemList.vue';
import FilterBar from './components/FilterBar.vue';
import CheckoutForm from './components/CheckoutForm.vue';
import { projects as initialProjects } from './data/projects.js';
import db from './data/db.json';

const projects = ref(initialProjects.map(project => ({
    ...project
})));
const transactions = ref(
    db.transactions.map(transaction => ({
        ...transaction
    }))
);

const totalInvestment = computed(() => {
    return transactions.value.reduce(
        (sum, transaction) => sum + Number(transaction.amount),
        0
    );
});

const investmentCount = computed(() => {
    return transactions.value.length;
});
const bookmarkIds = ref([]);
const showBookmarks = ref(false);

const bookmarksCount = computed(() => {
    return bookmarkIds.value.length;
});

function toggleBookmark(id) {
    if (bookmarkIds.value.includes(id)) {
        bookmarkIds.value = bookmarkIds.value.filter(
            item => item !== id
        );
    } else {
        bookmarkIds.value.push(id);
    }
}

const bookmarkedProjects = computed(() => {
    return projects.value.filter(project =>
        bookmarkIds.value.includes(project.id)
    );
});

const filters = reactive({
    searchQuery: '',
    category: 'all',
    sortBy: 'default',
    onlyActive: false
});

const categories = computed(() => {
    return [...new Set(
        projects.value.map(project => project.category)
    )];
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
            result.sort((a, b) => getProgress(b) - getProgress(a));
            break;

        case 'progress-asc':
            result.sort((a, b) => getProgress(a) - getProgress(b));
            break;

        case 'backers-desc':
            result.sort((a, b) => b.backersCount - a.backersCount);
            break;

        case 'backers-asc':
            result.sort((a, b) => a.backersCount - b.backersCount);
            break;
    }

    return result;
});

const pages = {
    home: 'Главная',
    catalog: 'Каталог проектов',
    detail: 'О проекте',
    collection: 'Мои инвестиции',
    checkout: 'Перевод средств'
};

const activePage = ref('catalog');
const selectedProjectId = ref(null);

function openCheckout(projectId) {
    selectedProjectId.value = projectId;
    window.location.hash = 'checkout';
}

function updatePage() {
    const page = window.location.hash.slice(1);
    activePage.value = Object.hasOwn(pages, page)
        ? page
        : 'catalog';
}

onMounted(() => {
    loadSavedData();
    updatePage();
    window.addEventListener('hashchange', updatePage);
});

onUnmounted(() => {
    window.removeEventListener('hashchange', updatePage);
});
function submitInvestment(data) {
    const project = projects.value.find(
        item => item.id === data.projectId
    );

    if (!project || project.isCompleted ||
        !Number.isFinite(data.amount) || data.amount <= 0) {
        return;
    }

    const alreadyInvested = transactions.value.some(
        item => item.projectId === project.id
    );

    transactions.value.push({
        id: crypto.randomUUID(),
        projectId: data.projectId,
        name: data.name,
        amount: data.amount,
        date: new Date().toISOString()
    });

    project.currentAmount += data.amount;

    if (!alreadyInvested) {
        project.backersCount += 1;
    }

    project.isCompleted =
        project.currentAmount >= project.goalAmount;

    selectedProjectId.value = null;

    window.location.hash = 'collection';
}
const STORAGE_KEY = 'common-start-lab8';

function loadSavedData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return;
        }

        const data = JSON.parse(savedData);

        if (Array.isArray(data.projects)) {
            projects.value = data.projects;
        }

        if (Array.isArray(data.transactions)) {
            transactions.value = data.transactions;
        }

        if (Array.isArray(data.bookmarkIds)) {
            bookmarkIds.value = data.bookmarkIds;
        }
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
    }
}
watch(
    [projects, transactions, bookmarkIds],
    () => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    projects: projects.value,
                    transactions: transactions.value,
                    bookmarkIds: bookmarkIds.value
                })
            );
        } catch (error) {
            console.error('Ошибка сохранения данных:', error);
        }
    },
    { deep: true }
);
</script>


<template>
    <div class="app">
            <AppHeader
        :total-investment="totalInvestment"
        :investment-count="investmentCount"
        :bookmarks-count="bookmarksCount"
            />

        <main class="app__main">
            <PageSection>
                <template #header>
                    <h1>{{ pages[activePage] }}</h1>
                </template>

                <template #default>
                    <div v-if="activePage === 'home'">
                        <h2>Поддержите проект, который вам близок</h2>

                        <p>
                            Выбирайте интересные проекты и помогайте
                            их авторам собрать средства на запуск.
                        </p>

                        <a href="#catalog">Перейти в каталог</a>

                        <img
                            class="page-image"
                            src="/images/team.jpg"
                            alt="Команда проекта"
                        />
                    </div>

                        <template v-else-if="activePage === 'catalog'">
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
                                    @toggle-bookmark="toggleBookmark"
                                    @reset="resetFilters"
                                />
                        </template>

                    <div v-else-if="activePage === 'detail'">
                        <h2>Свет в пути</h2>
                        <p>Походный фонарь с солнечной панелью.</p>

                        <img
                            class="page-image"
                            src="/images/lantern.jpg"
                            alt="Походный фонарь"
                        />
                    </div>

                    <div v-else-if="activePage === 'collection'">
                        <section class="bookmarks">
                            <h2>Отслеживаемые проекты: {{ bookmarksCount }}</h2>

                            <button
                                type="button"
                                @click="showBookmarks = !showBookmarks"
                            >
                                {{ showBookmarks ? 'Скрыть проекты' : 'Показать проекты' }}
                            </button>

                            <div v-show="showBookmarks">
                                <ItemList
                                    v-if="bookmarkedProjects.length > 0"
                                    :items="bookmarkedProjects"
                                    :bookmark-ids="bookmarkIds"
                                    @back-project="openCheckout"
                                    @toggle-bookmark="toggleBookmark"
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
                                Проект № {{ transaction.projectId }} —
                                {{ transaction.amount }} ₽
                            </p>
                        </div>
                    </div>
                    <div v-else-if="activePage === 'checkout'">
                        <CheckoutForm
                            :projects="projects"
                            v-model:projectId="selectedProjectId"
                            @submit-investment="submitInvestment"
                        />
                    </div>
                </template>

                <template #footer>
                    <p v-if="activePage === 'catalog'">
                        Найдено проектов: {{ filteredAndSortedItems.length }}
                        из {{ projects.length }}
                    </p>
                </template>
            </PageSection>
        </main>

        <AppFooter />
    </div>
</template>

<style lang="scss" scoped>
.app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;

    &__main {
        flex: 1;
        width: calc(100% - 40px);
        max-width: 1200px;
        margin: 0 auto;
        padding: 32px 0;
    }

    h1 {
        font-size: 40px;
        margin: 0;
    }
}
.page-image {
    display: block;
    width: 100%;
    max-width: 900px;
    margin-top: 20px;
    border-radius: 12px;
}
.bookmarks {
    margin-bottom: 30px;
    padding: 20px;
    background: white;
    border-radius: 12px;
    border: 1px solid #dedede;

    button {
        margin-bottom: 20px;
        padding: 10px 16px;
        background: #205443;
        color: white;
        border: none;
        border-radius: 6px;
        font: inherit;
        cursor: pointer;
    }
}
</style>