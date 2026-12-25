<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import PageSection from '../components/PageSection.vue';
import ProgressBar from '../components/ProgressBar.vue';
import BaseButton from '../components/BaseButton.vue';

import { useCatalogStore } from '../stores/catalog.js';
import { useInvestmentsStore } from '../stores/collection.js';

const route = useRoute();
const router = useRouter();

const catalogStore = useCatalogStore();
const investmentsStore = useInvestmentsStore();

const projectId = computed(() => Number(route.params.id));

const project = computed(() => {
    return catalogStore.getById(projectId.value);
});

const progressPercent = computed(() => {
    if (!project.value || project.value.goalAmount <= 0) {
        return 0;
    }

    return Math.min(
        100,
        project.value.currentAmount /
        project.value.goalAmount * 100
    );
});

const isBookmarked = computed(() => {
    return investmentsStore.bookmarkIds.includes(
        projectId.value
    );
});

const rewards = [
    {
        amount: 500,
        title: 'Благодарность за поддержку'
    },
    {
        amount: 1000,
        title: 'Новости о развитии проекта'
    },
    {
        amount: 5000,
        title: 'Упоминание среди спонсоров'
    }
];

function formatMoney(amount) {
    return Number(amount).toLocaleString('ru-RU') + ' ₽';
}

function openCheckout() {
    router.push({
        name: 'checkout',
        query: { projectId: projectId.value }
    });
}
</script>

<template>
    <PageSection>
        <template #header>
            <h1>
                {{ project ? project.title : 'Проект не найден' }}
            </h1>
        </template>

        <div v-if="project" class="project-detail">

            <img
                v-if="project.imageUrl"
                :src="project.imageUrl"
                :alt="project.imageAlt || project.title"
                class="project-detail__image"
            />

            <p class="project-detail__category">
                {{ project.category }}
            </p>

            <h2>Описание проекта</h2>

            <p>{{ project.description }}</p>

            <h2>Финансирование</h2>

            <div class="project-detail__amounts">
                <span>
                    Собрано {{ formatMoney(project.currentAmount) }}
                </span>

                <span>
                    Цель {{ formatMoney(project.goalAmount) }}
                </span>
            </div>

            <ProgressBar :progress-percent="progressPercent" />

            <p>Собрано: {{ Math.round(progressPercent) }}%</p>

            <p>Инвесторов: {{ project.backersCount }}</p>

            <p>
                Статус:
                {{ project.isCompleted
                    ? 'Сбор завершён'
                    : 'Активный сбор средств' }}
            </p>

            <h2>Уровни вознаграждений</h2>

            <div
                v-for="reward in rewards"
                :key="reward.amount"
                class="reward"
            >
                <strong>{{ formatMoney(reward.amount) }}</strong>
                <p>{{ reward.title }}</p>
            </div>

            <p class="reward-note">
                Вознаграждения демонстрационные.
            </p>

            <div class="project-detail__actions">
                <BaseButton
                    :disabled="project.isCompleted"
                    @click="openCheckout"
                >
                    Поддержать проект
                </BaseButton>

                <button
                    class="bookmark-button"
                    type="button"
                    @click="investmentsStore.toggleBookmark(projectId)"
                >
                    {{ isBookmarked
                        ? 'В отслеживаемых ✓'
                        : 'Отслеживать' }}
                </button>
            </div>

            <p>
                <RouterLink to="/catalog">
                    Вернуться в каталог
                </RouterLink>
            </p>
        </div>

        <div v-else>
            <p>Проект с таким идентификатором не существует.</p>

            <RouterLink to="/catalog">
                Вернуться в каталог
            </RouterLink>
        </div>
    </PageSection>
</template>

<style scoped>
.project-detail {
    background: white;
    padding: 24px;
    border-radius: 12px;
    border: 1px solid #dedede;
}

.project-detail__image {
    width: 100%;
    max-width: 800px;
    border-radius: 12px;
}

.project-detail__category,
.reward-note {
    color: #78827b;
}

.project-detail__amounts {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
}

.reward {
    padding: 16px;
    margin-bottom: 12px;
    border: 1px solid #dedede;
    border-radius: 8px;
    background: #f5f6f1;
}

.reward p {
    margin-bottom: 0;
}

.project-detail__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 24px;
}

.bookmark-button {
    padding: 12px 16px;
    border: 1px solid #205443;
    border-radius: 6px;
    color: #205443;
    background: white;
    font: inherit;
    cursor: pointer;
}
</style>