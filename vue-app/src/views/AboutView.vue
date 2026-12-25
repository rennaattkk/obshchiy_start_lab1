<script setup>
import PageSection from '../components/PageSection.vue';
</script>

<template>
    <PageSection>
        <template #header>
            <h1>О проекте</h1>
        </template>

        <h2>Платформа «Общий старт»</h2>

        <p>
            «Общий старт» — платформа краудфандинга,
            объединяющая авторов инициатив и людей,
            готовых поддержать их идеи.
        </p>

        <p>
            Пользователи могут просматривать проекты,
            отслеживать их развитие и совершать
            демонстрационные переводы средств.
        </p>

        <img
            class="page-image"
            src="/images/team.jpg"
            alt="Команда проекта"
        />

        <p>
            <RouterLink to="/catalog">
                Посмотреть проекты
            </RouterLink>
        </p>
    </PageSection>
</template>