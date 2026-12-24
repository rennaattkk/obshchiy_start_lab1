<template>
    <section class="page-section">
        <header class="page-section__header">
            <slot name="header"></slot>
        </header>

        <div class="page-section__content">
            <slot name="default"></slot>
        </div>

        <footer class="page-section__footer">
            <slot name="footer"></slot>
        </footer>
    </section>
</template>

<style lang="scss" scoped>
.page-section {
    &__header {
        margin-bottom: 20px;
    }

    &__footer {
        margin-top: 20px;
    }
}
</style>