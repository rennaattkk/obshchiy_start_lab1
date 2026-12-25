<script setup>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
</script>

<template>
    <div class="app">
        <AppHeader />

        <main class="app__main">
            <RouterView />
        </main>

        <AppFooter />
    </div>
</template>

<style lang="scss">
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