const API_URL = "http://127.0.0.1:3000";

async function request(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, options);

    if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    return await response.json();
}

export async function getProjects() {
    return await request("/projects");
}

export async function getTransactions() {
    return await request("/transactions");
}

export async function createProject(project) {
    return await request("/projects", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(project)
    });
}

export async function createTransaction(transaction) {
    return await request("/transactions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(transaction)
    });
}