<template>
    <header class="app-header">
        <a class="app-header__logo" href="#home">
            Общий старт
        </a>

        <nav class="app-header__nav">
            <a href="#home">Главная</a>
            <a href="#catalog">Каталог</a>
            <a href="#detail">О проекте</a>
            <a href="#collection">Мои инвестиции</a>
            <a href="#checkout">Перевод средств</a>
        </nav>
    </header>
</template>

<style lang="scss" scoped>
.app-header {
    background: white;
    padding: 20px;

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
</style>