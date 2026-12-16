"use strict";

const defaultProjects = [
    {
        id: 1,
        title: "Свет в пути",
        category: "Технологии",
        goal: 300000,
        collected: 180000,
        investors: 90,
        hasDetails: true,
        details: {
            description: "Походный фонарь с солнечной панелью.",
            image: "images/lantern.jpg",
            imageAlt: "Походный фонарь с солнечной панелью"
        }
    },
    {
        id: 2,
        title: "Открытая мастерская",
        category: "Социальные проекты",
        goal: 150000,
        collected: 95000,
        investors: 50,
        hasDetails: false,
        details: {
            description: "Инструменты для ремонта вещей.",
            image: "images/workshop.jpg",
            imageAlt: "Верстак с инструментами для ремонта"
        }
    },
    {
        id: 3,
        title: "Городские семена",
        category: "Экология",
        goal: 80000,
        collected: 80000,
        investors: 40,
        hasDetails: false,
        details: {
            description: "Наборы для выращивания зелени.",
            image: "images/seeds.jpg",
            imageAlt: "Зелень в горшках на подоконнике"
        }
    },
    {
        id: 4,
        title: "Книжный обмен",
        category: "Культура",
        goal: 50000,
        collected: 62000,
        investors: 31,
        hasDetails: false,
        details: { description: "Полки для обмена книгами в районе." }
    },
    {
        id: 5,
        title: "Чистый берег",
        category: "Экология",
        goal: 120000,
        collected: 74000,
        investors: 37,
        hasDetails: false,
        details: { description: "Инвентарь для уборки берега реки." }
    },
    {
        id: 6,
        title: "Роботы на уроке",
        category: "Образование",
        goal: 220000,
        collected: 145000,
        investors: 58,
        hasDetails: false,
        details: { description: "Наборы по робототехнике для школьного кружка." }
    },
    {
        id: 7,
        title: "Тёплый дом",
        category: "Социальные проекты",
        goal: 90000,
        collected: 90000,
        investors: 45,
        hasDetails: false,
        details: { description: "Утеплённые домики для приюта животных." }
    },
    {
        id: 8,
        title: "Тихий двор",
        category: "Городская среда",
        goal: 140000,
        collected: 56000,
        investors: 28,
        hasDetails: false,
        details: { description: "Скамейки и озеленение двора." }
    },
    {
        id: 9,
        title: "Истории города",
        category: "Культура",
        goal: 70000,
        collected: 84000,
        investors: 42,
        hasDetails: false,
        details: { description: "Аудиопрогулка по историческим улицам." }
    },
    {
        id: 10,
        title: "Велоостановка",
        category: "Городская среда",
        goal: 105000,
        collected: 43000,
        investors: 20,
        hasDetails: false,
        details: { description: "Парковка и стойка для ремонта велосипедов." }
    },
    {
        id: 11,
        title: "Вторая жизнь ткани",
        category: "Экология",
        goal: 65000,
        collected: 39000,
        investors: 26,
        hasDetails: false,
        details: { description: "Мастерская по ремонту и переделке одежды." }
    },
    {
        id: 12,
        title: "Наука во дворе",
        category: "Образование",
        goal: 110000,
        collected: 82500,
        investors: 55,
        hasDetails: false,
        details: { description: "Открытые занятия с простыми опытами." }
    },
    {
        id: 13,
        title: "Датчик воздуха",
        category: "Технологии",
        goal: 175000,
        collected: 110000,
        investors: 44,
        hasDetails: false,
        details: { description: "Устройство для наблюдения за качеством воздуха." }
    },
    {
        id: 14,
        title: "Кино под звёздами",
        category: "Культура",
        goal: 130000,
        collected: 59000,
        investors: 29,
        hasDetails: false,
        details: { description: "Экран и оборудование для летнего кинотеатра." }
    },
    {
        id: 15,
        title: "Сад для всех",
        category: "Городская среда",
        goal: 100000,
        collected: 26500,
        investors: 17,
        hasDetails: false,
        details: { description: "Общественный сад с грядками для жителей." }
    }
];
const savedProjects = localStorage.getItem("projects");

const projects = savedProjects
    ? JSON.parse(savedProjects)
    : defaultProjects;

function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(projects));
}
class Project {
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.category = data.category;
        this.goal = data.goal;
        this.collected = data.collected;
        this.investors = data.investors;
        this.hasDetails = data.hasDetails;
        this.details = data.details;
    }

    render() {
        const card = document.createElement("article");
        card.setAttribute("class", "catalog__card project-card");
        card.dataset.id = this.id;

        const media = document.createElement("div");
        media.setAttribute("class", "project-card__media");

        if (this.details.image) {
            const image = document.createElement("img");
            image.setAttribute("class", "project-card__image");
            image.setAttribute("src", this.details.image);
            image.setAttribute("alt", this.details.imageAlt);
            media.append(image);
            card.append(media);
        }

        if (this.collected >= this.goal) {
            const badge = document.createElement("span");
            badge.textContent = "Сбор завершён";

            if (this.details.image) {
                badge.setAttribute("class", "project-card__badge");
                media.append(badge);
            } else {
                card.append(badge);
            }
        }

        const title = document.createElement("h2");
        title.setAttribute("class", "project-card__title");
        title.textContent = this.title;

        const category = document.createElement("p");
        category.textContent = this.category;

        const description = document.createElement("p");
        description.textContent = this.details.description;

        const funding = document.createElement("div");
        funding.setAttribute("class", "project-card__funding");

        const amounts = document.createElement("p");
        amounts.setAttribute("class", "project-card__amounts");

        const collected = document.createElement("span");
        collected.textContent = `Собрано ${this.collected.toLocaleString("ru-RU")} ₽`;

        const goal = document.createElement("span");
        goal.textContent = `Цель ${this.goal.toLocaleString("ru-RU")} ₽`;

        amounts.append(collected, goal);

        const progress = document.createElement("progress");
        progress.setAttribute("class", "project-card__progress");
        progress.setAttribute("max", this.goal);
        progress.setAttribute("value", Math.min(this.collected, this.goal));
        progress.setAttribute("aria-label", `Сбор проекта «${this.title}»`);

        funding.append(amounts, progress);
        card.append(title, category, description, funding);

        if (this.hasDetails) {
            const link = document.createElement("a");
            link.setAttribute("class", "project-card__action");
            link.setAttribute("href", "detail.html");
            link.textContent = "Подробнее о проекте";
            card.append(link);
        }
        const investButton = document.createElement("button");
        investButton.setAttribute("class", "project-card__action");
        investButton.setAttribute("type", "button");
        investButton.dataset.action = "invest";
        investButton.textContent = "Инвестировать";

        card.append(investButton);
        return card;
    }
}

function renderCatalog(items) {
    const catalog = document.querySelector("#catalog-container");

    if (!catalog) {
        return;
    }
    catalog.replaceChildren();
    for (const data of items) {
        const project = new Project(data);
        const card = project.render();

        catalog.append(card);
    }
}

renderCatalog(projects);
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
        "Выполнение цели, %": (project.collected / project.goal) * 100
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

analyzeProjects(projects);
function initProjectForm() {
    const form = document.querySelector("#project-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const newProject = {
            id: Date.now(),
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

        projects.push(newProject);
        saveProjects();

        form.reset();

        document.querySelector("#project-result").textContent =
            "Проект успешно создан и добавлен в каталог!";
    });
}

initProjectForm();
function initCatalogEvents() {
    const catalog = document.querySelector("#catalog-container");

    if (!catalog) {
        return;
    }

    catalog.addEventListener("click", (event) => {
        const button = event.target.closest('[data-action="invest"]');

        if (!button) {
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

        project.collected += 1000;
        project.investors += 1;

        saveProjects();
        renderCatalog(projects);
    });
}

initCatalogEvents();