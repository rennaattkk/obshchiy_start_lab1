<script setup>
import { ref, reactive, computed } from 'vue';

const props = defineProps({
    projects: {
        type: Array,
        required: true
    }
});

const projectId = defineModel('projectId');
const emit = defineEmits(['submit-investment']);

const form = reactive({
    name: '',
    amount: null
});

const submitted = ref(false);

const selectedProject = computed(() => {
    return props.projects.find(
        project => project.id === projectId.value
    );
});

const errors = computed(() => ({
    project: !selectedProject.value || selectedProject.value.isCompleted
        ? 'Выберите проект с активным сбором'
        : '',

    name: !form.name.trim()
        ? 'Введите имя'
        : '',

    amount: !Number.isFinite(form.amount) || form.amount <= 0
        ? 'Введите сумму больше нуля'
        : ''
}));

const isValid = computed(() => {
    return !Object.values(errors.value).some(Boolean);
});

function submitForm() {
    submitted.value = true;

    if (!isValid.value) {
        return;
    }

    emit('submit-investment', {
        projectId: projectId.value,
        name: form.name,
        amount: form.amount
    });

    form.name = '';
    form.amount = null;
    submitted.value = false;
}
</script>

<template>
    <form
        class="checkout-form"
        novalidate
        @submit.prevent="submitForm"
    >
        <label>
            Выберите проект

            <select v-model="projectId">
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
        </label>

        <p v-if="submitted && errors.project" class="error">
            {{ errors.project }}
        </p>

        <label>
            Имя инвестора

            <input
                v-model.trim="form.name"
                type="text"
                placeholder="Введите имя"
            />
        </label>

        <p v-if="submitted && errors.name" class="error">
            {{ errors.name }}
        </p>

        <label>
            Сумма перевода, ₽

            <input
                v-model.number="form.amount"
                type="number"
                min="1"
                placeholder="Введите сумму"
            />
        </label>

        <p v-if="submitted && errors.amount" class="error">
            {{ errors.amount }}
        </p>

        <button type="submit">
            Поддержать проект
        </button>

        <p class="checkout-form__note">
            Демонстрационная форма.
            Реальные средства не списываются.
        </p>
    </form>
</template>

<style lang="scss" scoped>
.checkout-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-width: 500px;
    padding: 24px;
    background: white;
    border: 1px solid #dedede;
    border-radius: 12px;

    label {
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-weight: 500;
    }

    input,
    select,
    button {
        padding: 12px;
        border: 1px solid #c8d9cf;
        border-radius: 6px;
        font: inherit;
    }

    button {
        background: #205443;
        color: white;
        cursor: pointer;
    }

    .error {
        color: #b91c1c;
        margin: 0;
        font-size: 14px;
    }

    &__note {
        color: #64746c;
        font-size: 14px;
    }
}
</style>