export type RemoveItem = (index: number) => void;

export const getTracks = () => {
    const promise = fetch('http://localhost:3000/data', {}).then(res => res.json())

    return promise;
}
