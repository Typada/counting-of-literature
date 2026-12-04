import {API_URL} from "./config.ts";

export const getItems = () => {
    const promise = fetch(API_URL, {}).then(res => res.json())

    return promise;
}


export async function deleteItem(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/data/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error(`Не удалось удалить запись: ${res.status}`)
}