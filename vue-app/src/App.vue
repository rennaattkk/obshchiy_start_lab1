<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import PageSection from './components/PageSection.vue';
import ItemList from './components/ItemList.vue';
import { projects } from './data/projects.js';
import db from './data/db.json';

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
    updatePage();
    window.addEventListener('hashchange', updatePage);
});

onUnmounted(() => {
    window.removeEventListener('hashchange', updatePage);
});
</script>

<template>
    <div class="app">
        <AppHeader />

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

                      <ItemList
                      v-else-if="activePage === 'catalog'"
                      :items="projects"
                      @invest="openCheckout"
                      />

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
                        <p v-if="!db.transactions.length">
                            Инвестиций пока нет.
                        </p>

                        <div
                            v-for="transaction in db.transactions"
                            :key="transaction.id"
                        >
                            <p>
                                Проект № {{ transaction.projectId }} —
                                {{ transaction.amount }} ₽
                            </p>
                        </div>
                    </div>
                    <div v-else-if="activePage === 'checkout'">
                      <p>Выберите проект для поддержки:</p>

                      <select v-model="selectedProjectId">
                          <option :value="null" disabled>
                              Выберите проект
                          </option>

                          <option
                              v-for="project in projects"
                              :key="project.id"
                              :value="project.id"
                              :disabled="project.isCompleted"
                          >
                              {{ project.title }}
                          </option>
                      </select>

                      <p>Демонстрационная форма. Перевод не выполняется.</p>
                    </div>
                </template>

                <template #footer>
                    <p v-if="activePage === 'catalog'">
                        Всего проектов: {{ projects.length }}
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
</style>