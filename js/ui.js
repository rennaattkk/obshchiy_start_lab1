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

export function renderCatalog(items) {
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