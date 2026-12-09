import {API_URL} from "./config.ts";
import type {ItemPatch, OneLiteratureData} from "../constants/literature-types.ts";

const MOCK_RESPONSE: { data: OneLiteratureData[]; $schema?: string } = {
    data: [
        {
            name: 'U-09',
            type: 'Визитка',
            createdAt: '2026-12-02T12:45:39.559Z',
            id: 't00PGhRIiAc',
        },
        {
            name: 'U-10',
            type: 'Визитка',
            createdAt: '2026-12-02T12:46:54.642Z',
            id: 'GVYXZo-wT_U',
        },
        {
            name: 'Что для вас Библия',
            type: 'Буклет',
            createdAt: '2026-12-02T12:47:54.359Z',
            id: 'lvp09ynjmi8',
        },
        {
            name: 'Что ',
            type: 'Визитка',
            createdAt: '2026-12-02T12:48:10.825Z',
            id: 'qeG8zsiwnkQ',
            stackOrQuantity: 1.3,
        },
        {
            name: 'Мир во всем мире - возможно ли такое',
            type: 'Публикация',
            createdAt: '2026-12-04T12:07:20.027Z',
            id: 'ijjuzSfOdPE',
            stackOrQuantity: 3,
        },
        {
            name: 'testiks',
            type: 'Публикация',
            createdAt: '2026-12-09T14:19:44.805Z',
            id: '4eK19ZmQT1c',
            stackOrQuantity: 22223,
        },
    ],
    $schema: './node_modules/json-server/schema.json',
}

export async function getItems(): Promise<OneLiteratureData[]> {
    // Временная заглушка с небольшой имитацией задержки сети
    await new Promise((resolve) => setTimeout(resolve, 200))
    return MOCK_RESPONSE.data

    // Оригинальный запрос:
    // const res = await fetch(API_URL)
    // if (!res.ok) throw new Error(`Не удалось загрузить список: ${res.status}`)
    // const json: { data: OneLiteratureData[] } = await res.json()
    // return json.data
}


export async function deleteBook(id: string): Promise<void> {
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

export async function updateItem(id: string, patch: ItemPatch): Promise<OneLiteratureData> {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(patch)
    })
    if (!res.ok) throw new Error(`Не удалось обновить статус у публикации с таким id ${id}: ${res.status}`)
    return res.json()
}