<script setup>
import { ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute, useRouter } from 'vue-router';

import PageSection from '../components/PageSection.vue';
import CheckoutForm from '../components/CheckoutForm.vue';

import { useCatalogStore } from '../stores/catalog.js';
import { useInvestmentsStore } from '../stores/collection.js';

const route = useRoute();
const router = useRouter();

const catalogStore = useCatalogStore();
const investmentsStore = useInvestmentsStore();

const { projects } = storeToRefs(catalogStore);

const selectedProjectId = ref(null);
const errorMessage = ref('');

watch(
    () => route.query.projectId,
    (id) => {
        const project = catalogStore.getById(id);

        selectedProjectId.value =
            project && !project.isCompleted
                ? project.id
                : null;
    },
    { immediate: true }
);

function submitInvestment(data) {
    errorMessage.value = '';

    const success = investmentsStore.investInProject(data);

    if (success) {
        router.push({
            name: 'collection',
            query: { success: '1' }
        });
    } else {
        errorMessage.value =
            'Не удалось выполнить перевод. Проверьте данные.';
    }
}
</script>

<template>
    <PageSection>
        <template #header>
            <h1>Перевод средств</h1>
        </template>

        <CheckoutForm
            :projects="projects"
            v-model:projectId="selectedProjectId"
            @submit-investment="submitInvestment"
        />

        <p v-if="errorMessage" class="error-message">
            {{ errorMessage }}
        </p>
    </PageSection>
</template>

<style scoped>
.error-message {
    color: #b42318;
    margin-top: 16px;
}
</style>