import { defineStore } from 'pinia';

export const useCatalogStore = defineStore('catalog', {
    state: () => ({
        projects: [],
        isLoading: false,
        error: null
    }),

    getters: {
        getById: (state) => (id) => {
            return state.projects.find(
                project => project.id === Number(id)
            );
        },

        categories: (state) => {
            return [...new Set(
                state.projects.map(project => project.category)
            )];
        }
    },

    actions: {
        async loadProjects(savedProjects) {
            this.isLoading = true;
            this.error = null;

            try {
                const { projects: initialProjects } =
                    await import('../data/projects.js');

                const source = Array.isArray(savedProjects)
                    ? savedProjects
                    : initialProjects;

                this.projects = source.map(project => ({
                    ...project
                }));
            } catch (error) {
                this.error = 'Не удалось загрузить проекты';
                console.error(error);
            } finally {
                this.isLoading = false;
            }
        },

        increaseFunding(id, amount, isNewBacker) {
            const project = this.getById(id);

            if (!project || project.isCompleted ||
                !Number.isFinite(amount) || amount <= 0) {
                return false;
            }

            project.currentAmount += amount;

            if (isNewBacker) {
                project.backersCount += 1;
            }

            project.isCompleted =
                project.currentAmount >= project.goalAmount;

            return true;
        }
    }
});