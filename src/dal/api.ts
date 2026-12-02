import {API_URL} from "./config.ts";

export type RemoveItem = (index: string) => void;

export const getTracks = () => {
    const promise = fetch(API_URL, {}).then(res => res.json())

    return promise;
}
