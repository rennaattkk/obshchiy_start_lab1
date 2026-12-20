import {
    getProjects,
    getTransactions,
    createProject,
    createTransaction
} from "./api.js";

import { renderCatalog } from "./ui.js";

let projects = [];
let isInvesting = false;

function setStatus(element, message, type = "") {
    if (!element) {
        return;
    }

    element.textContent = message;
    element.classList.add("api-status");
    element.classList.toggle("api-status--loading", type === "loading");
    element.classList.toggle("api-status--error", type === "error");
    element.hidden = !message;
}

function applyTransaction(transaction) {
    const project = projects.find(
        (item) => item.id === transaction.projectId
    );

    if (project) {
        project.collected += transaction.amount;
        project.investors += 1;
    }
}

async function loadCatalog(status) {
    setStatus(status, "Загрузка проектов...", "loading");

    try {
        projects = await getProjects();

        const transactions = await getTransactions();

        for (const transaction of transactions) {
            applyTransaction(transaction);
        }

        renderCatalog(projects);
        analyzeProjects(projects);

        setStatus(status, "");
    } catch (error) {
        console.error(error);

        setStatus(
            status,
            "Не удалось загрузить проекты. Проверьте подключение к серверу.",
            "error"
        );
    }
}

function analyzeProjects(items) {
    const completedProjects = items.filter(
        (project) => project.collected >= project.goal
    );

    const totalCollected = items.reduce(
        (sum, project) => sum + project.collected,
        0
    );

    const totalInvestors = items.reduce(
        (sum, project) => sum + project.investors,
        0
    );

    console.log("Проекты, собравшие 100% цели и больше:");

    console.table(completedProjects.map((project) => ({
        "Проект": project.title,
        "Собрано, ₽": project.collected,
        "Цель, ₽": project.goal,
        "Выполнение цели, %":
            (project.collected / project.goal) * 100
    })));

    console.log("Всего собрано, ₽:", totalCollected);

    console.log("Всего инвесторов по проектам:", totalInvestors);

    if (totalInvestors > 0) {
        const averageContribution = totalCollected / totalInvestors;

        console.log("Средний взнос, ₽:", averageContribution.toFixed(2));
    } else {
        console.log("Средний взнос пока нельзя рассчитать: нет инвесторов.");
    }
}

function initProjectForm() {
    const form = document.querySelector("#project-form");

    if (!form) {
        return;
    }

    const result = document.querySelector("#project-result");
    const button = form.querySelector('[type="submit"]');

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const newProject = {
            title: form.elements.title.value.trim(),
            category: form.elements.category.value,
            goal: Number(form.elements.goal.value),
            collected: 0,
            investors: 0,
            hasDetails: false,
            details: {
                description: form.elements.description.value.trim(),
                image: "",
                imageAlt: ""
            }
        };

        if (button) {
            button.disabled = true;
        }

        setStatus(result, "Отправка проекта...", "loading");

        try {
            await createProject(newProject);

            form.reset();

            setStatus(
                result,
                "Проект успешно создан и добавлен в каталог!"
            );
        } catch (error) {
            console.error(error);

            setStatus(
                result,
                "Не удалось создать проект.",
                "error"
            );
        } finally {
            if (button) {
                button.disabled = false;
            }
        }
    });
}

function initCatalogEvents(catalog, status) {
    catalog.addEventListener("click", async (event) => {
        const button = event.target.closest('[data-action="invest"]');

        if (!button || isInvesting) {
            return;
        }

        const card = button.closest("[data-id]");
        const projectId = Number(card.dataset.id);

        const project = projects.find(
            (item) => item.id === projectId
        );

        if (!project) {
            return;
        }

        const transaction = {
            projectId: project.id,
            amount: 1000,
            date: new Date().toISOString()
        };

        isInvesting = true;
        button.disabled = true;

        setStatus(status, "Отправка транзакции...", "loading");

        try {
            const savedTransaction = await createTransaction(transaction);

            applyTransaction(savedTransaction);

            renderCatalog(projects);
            analyzeProjects(projects);

            setStatus(status, "Тестовый вклад успешно сохранён!");
        } catch (error) {
            console.error(error);

            setStatus(
                status,
                "Не удалось выполнить перевод.",
                "error"
            );
        } finally {
            isInvesting = false;
            button.disabled = false;
        }
    });
}

function init() {
    initProjectForm();

    const catalog = document.querySelector("#catalog-container");

    if (catalog) {
        const status = document.createElement("p");

        status.setAttribute("role", "status");
        catalog.before(status);

        initCatalogEvents(catalog, status);
        loadCatalog(status);
    }
}

init();