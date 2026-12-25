<script setup>
defineProps({
    categories: {
        type: Array,
        required: true
    }
});

const searchQuery = defineModel('searchQuery');
const category = defineModel('category');
const sortBy = defineModel('sortBy');
const onlyActive = defineModel('onlyActive');

const emit = defineEmits(['reset']);
</script>

<template>
    <div class="filter-bar">
        <label>
            Поиск по названию
            <input
                v-model.trim="searchQuery"
                type="text"
                placeholder="Введите название проекта..."
            />
        </label>

        <label>
            Категория
            <select v-model="category">
                <option value="all">Все категории</option>

                <option
                    v-for="item in categories"
                    :key="item"
                    :value="item"
                >
                    {{ item }}
                </option>
            </select>
        </label>

        <label>
            Сортировка
            <select v-model="sortBy">
                <option value="default">По умолчанию</option>
                <option value="progress-desc">По проценту сбора ↓</option>
                <option value="progress-asc">По проценту сбора ↑</option>
                <option value="backers-desc">По числу спонсоров ↓</option>
                <option value="backers-asc">По числу спонсоров ↑</option>
            </select>
        </label>

        <label class="filter-bar__checkbox">
            <input
                v-model="onlyActive"
                type="checkbox"
            />
            Активный сбор средств
        </label>

        <button
            type="button"
            @click="emit('reset')"
        >
            Сбросить фильтры
        </button>
    </div>
</template>

<style lang="scss" scoped>
.filter-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 20px;
    padding: 20px;
    margin-bottom: 24px;
    background: white;
    border-radius: 12px;
    border: 1px solid #dedede;

    label {
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-weight: 500;
    }

    input,
    select,
    button {
        padding: 10px 12px;
        border: 1px solid #c8d9cf;
        border-radius: 6px;
        font: inherit;
    }

    &__checkbox {
        flex-direction: row !important;
        align-items: center;
        padding: 10px 0;

        input {
            accent-color: #205443;
        }
    }

    button {
        background: #205443;
        color: white;
        cursor: pointer;
    }
}
</style>