import {API_URL} from "./config.ts";
import type {OneLiteratureItemData} from "../constants/literature-types.ts";

export async function getItems(): Promise<OneLiteratureItemData[]> {
    const res = await fetch(API_URL)
    if (!res.ok) throw new Error(`Не удалось загрузить список: ${res.status}`)
    return res.json()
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

export async function updateItem(id: string, newType: string): Promise<OneLiteratureItemData> {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            type: newType
        })
    })
    if (!res.ok) throw new Error(`Не удалось обновить статус у публикации с таким id ${id}: ${res.status}`)
    return res.json()
}