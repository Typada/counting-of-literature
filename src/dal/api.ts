import {API_URL} from "./config.ts";

export const getItems = () => {
    const promise = fetch(API_URL, {}).then(res => res.json())

    return promise;
}


export async function deleteItem(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/${id}`, {method: 'DELETE'})
    if (!res.ok) throw new Error(`Не удалось удалить запись: ${res.status}`)
}

export async function createItem(item: string | null, typeValue: string) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name: item,
            type: typeValue,
            createdAt: new Date().toISOString(),
        }),
    });

    if (!response.ok) throw new Error(`Не удалось создать запись: ${response.status}`)
    return response.json()
}