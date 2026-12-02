const API_URL = "http://localhost:3001/api";
async function request(path, options) {
    const response = await fetch(`${API_URL}${path}`, options);
    if (!response.ok) {
        throw new Error("Ошибка запроса к серверу");
    }
    return response.json();
}
export function getBalance() {
    return request("/balance");
}
export function getTransactions() {
    return request("/transactions");
}
export function deposit(amount, category) {
    return request("/deposit", {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify({ amount, category }),
    });
}
export function withdraw(amount, category) {
    return request("/withdraw", {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify({ amount, category }),
    });
}
