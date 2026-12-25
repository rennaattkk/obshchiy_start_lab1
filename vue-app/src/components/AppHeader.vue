<template>
    <header class="app-header">

        <RouterLink class="app-header__logo" to="/">
            Общий старт
        </RouterLink>

        <nav class="app-header__nav">
            <RouterLink to="/">Главная</RouterLink>

            <RouterLink to="/catalog">
                Каталог
            </RouterLink>

            <RouterLink to="/about">
                О проекте
            </RouterLink>

            <RouterLink to="/collection">
                Мои инвестиции
            </RouterLink>

            <RouterLink to="/checkout">
                Перевод средств
            </RouterLink>
        </nav>

        <div class="app-header__stats">
            <span>
                Инвестировано:
                {{ totalInvestment.toLocaleString('ru-RU') }} ₽
            </span>

            <span>
                Переводов: {{ investmentCount }}
            </span>

            <span>
                Отслеживаемых: {{ bookmarksCount }}
            </span>
        </div>

    </header>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useInvestmentsStore } from '../stores/collection.js';

const investmentsStore = useInvestmentsStore();

const {
    totalInvestment,
    investmentCount,
    bookmarksCount
} = storeToRefs(investmentsStore);
</script>

<style lang="scss" scoped>
.app-header {
    background: white;
    padding: 20px;

.app-header__stats {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 16px;
    color: #205443;
    font-weight: 500;
}

    &__logo {
        font-size: 24px;
        font-weight: bold;
        color: #17241e;
        text-decoration: none;
    }

    &__nav {
        display: flex;
        flex-wrap: wrap;
        gap: 24px;
        margin-top: 20px;

        a {
            color: #205443;
            text-decoration: none;

            &:hover {
                text-decoration: underline;
            }
        }
    }
}
.app-header__nav .router-link-exact-active {
    font-weight: 700;
    color: #205443;
    text-decoration: underline;
    text-underline-offset: 6px;
}
</style>