<script setup>
import PageSection from '../components/PageSection.vue';
</script>

<template>
    <PageSection>
        <template #header>
            <h1>Ошибка 404</h1>
        </template>

        <div class="not-found">
            <h2>Страница не найдена</h2>

            <p>
                Запрашиваемая страница не существует
                или была удалена.
            </p>

            <RouterLink to="/" class="home-link">
                Вернуться на главную
            </RouterLink>
        </div>
    </PageSection>
</template>

<style scoped>
.not-found {
    text-align: center;
    padding: 60px 20px;
}

.home-link {
    display: inline-block;
    padding: 12px 20px;
    background: #205443;
    color: white;
    border-radius: 6px;
    text-decoration: none;
}
</style>