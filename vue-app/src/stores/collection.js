import { defineStore } from 'pinia';
import { useCatalogStore } from './catalog.js';
import db from '../data/db.json';

export const useInvestmentsStore = defineStore('investments', {
    state: () => ({
        transactions: db.transactions.map(transaction => ({
            ...transaction
        })),

        bookmarkIds: []
    }),

    getters: {
        totalInvestment: (state) => {
            return state.transactions.reduce(
                (sum, transaction) =>
                    sum + Number(transaction.amount),
                0
            );
        },

        investmentCount: (state) => {
            return state.transactions.length;
        },

        bookmarksCount: (state) => {
            return state.bookmarkIds.length;
        },

        bookmarkedProjects: (state) => {
            const catalogStore = useCatalogStore();

            return catalogStore.projects.filter(
                project => state.bookmarkIds.includes(project.id)
            );
        }
    },

    actions: {
        toggleBookmark(id) {
            if (this.bookmarkIds.includes(id)) {
                this.removeBookmark(id);
            } else {
                this.bookmarkIds.push(id);
            }
        },

        removeBookmark(id) {
            this.bookmarkIds = this.bookmarkIds.filter(
                item => item !== id
            );
        },

        clearBookmarks() {
            this.bookmarkIds = [];
        },

        investInProject(data) {
            const catalogStore = useCatalogStore();

            const project = catalogStore.getById(data.projectId);

            if (!project || project.isCompleted ||
                !Number.isFinite(data.amount) ||
                data.amount <= 0 ||
                !data.name?.trim()) {
                return false;
            }

            const alreadyInvested = this.transactions.some(
                item => item.projectId === project.id
            );

            const updated = catalogStore.increaseFunding(
                project.id,
                data.amount,
                !alreadyInvested
            );

            if (!updated) {
                return false;
            }

            this.transactions.push({
                id: crypto.randomUUID(),
                projectId: project.id,
                name: data.name.trim(),
                amount: data.amount,
                date: new Date().toISOString()
            });

            return true;
        }
    }
});

const STORAGE_KEY = 'common-start-lab9';

export async function initializeStores(pinia) {
    const catalogStore = useCatalogStore(pinia);
    const investmentsStore = useInvestmentsStore(pinia);

    let savedData = null;

    try {
        const saved = localStorage.getItem(STORAGE_KEY)
            ?? localStorage.getItem('common-start-lab8');

        if (saved) {
            savedData = JSON.parse(saved);
        }
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
    }

    await catalogStore.loadProjects(savedData?.projects);

    if (Array.isArray(savedData?.transactions)) {
        investmentsStore.transactions = savedData.transactions;
    }

    if (Array.isArray(savedData?.bookmarkIds)) {
        investmentsStore.bookmarkIds = savedData.bookmarkIds;
    }

    function saveData() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    projects: catalogStore.projects,
                    transactions: investmentsStore.transactions,
                    bookmarkIds: investmentsStore.bookmarkIds
                })
            );
        } catch (error) {
            console.error('Ошибка сохранения данных:', error);
        }
    }

    if (!catalogStore.error) {
        investmentsStore.$subscribe(saveData, {
            detached: true
        });

        catalogStore.$subscribe(saveData, {
            detached: true
        });

        saveData();
    }
}

