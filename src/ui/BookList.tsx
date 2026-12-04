import {useEffect, useMemo, useState} from "react";
import {Item} from "./Item.tsx";
import {getTracks, type RemoveItem} from "../dal/api.ts";
import {MessagePopup} from "./MessagePopup.tsx";
import styles from './BookList.module.css'
import {Filtration} from "./Filtration.tsx";
import {API_URL} from "../dal/config.ts";
import {LITERATURE_TYPE_ORDER, DEFAULT_LITERATURE_TYPE, type LiteratureType, type OneLiteratureItemData} from "../constants/literature-types.ts";
import {DEFAULT_LITERATURE_SORT, LITERATURE_SORT, type LITERATURE_SORT_TYPE} from "../constants/literature-sort.ts";

export function BookList() {

    const [books, setBooks] = useState<Array<OneLiteratureItemData> | null>(null);
    const [newItemValue, setNewItemValue] = useState<string>('');
    const [isEmptyValue, setIsEmptyValue] = useState<boolean | null>(null);
    const [isAdding, setIsAdding] = useState<boolean>(false);
    const [isLoadingList, setIsLoadingList] = useState<boolean>(true);
    const [typeValue, setTypeValue] = useState<LiteratureType>(DEFAULT_LITERATURE_TYPE);
    const [sortOrGroup, setSortOrGroup] = useState<LITERATURE_SORT_TYPE>(DEFAULT_LITERATURE_SORT);

    const sortedItems = useMemo(() => {
        if (!books) return [];
        const copy = [...books];

        if (sortOrGroup === LITERATURE_SORT.named) {
            return copy.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        }

        if (sortOrGroup === LITERATURE_SORT.group) {
            const rank = (type: LiteratureType) => {
                const index = LITERATURE_TYPE_ORDER.indexOf(type)
                return index === -1 ? LITERATURE_TYPE_ORDER.length : index
            }
            return copy.sort((a, b) => rank(a.type) - rank(b.type))
        }

        // По умолчанию: "Date" (от новых к старым)
        return copy.sort((a, b) => {
            const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return timeB - timeA;
        });
    }, [books, sortOrGroup]);

    useEffect(() => {
        getTracks()
            .then(res => setBooks(res))
            .finally(() => setIsLoadingList(false))
    }, [])

    const removeItem: RemoveItem = async (id: string) => {
        if (!books) return;

        const itemToDelete = books.find((book) => book.id === id);
        if (!itemToDelete) return;

        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        })

        if (response.ok) {
            setBooks((prevBooks) => {
                if (prevBooks === null) {
                    return null;
                }
                return prevBooks.filter((book) => book.id !== id)
            })
        }
    }

    async function pushItems(item: string | null): Promise<void> {
        if (isAdding) return;

        setIsAdding(true);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: item,
                    type: typeValue, // default type
                    createdAt: new Date().toISOString(),
                }),
            });

            if (!response.ok) {
                return;
            }

            const createdBook = await response.json();

            setBooks((prevBooks) => {
                if (prevBooks === null) {
                    return [createdBook];
                }
                return [...prevBooks, createdBook]
            });

            setNewItemValue("")
            setIsEmptyValue(false)
        } finally {
            setIsAdding(false);
        }
    }


    return (
        <>
            <MessagePopup isOpen={isAdding}/>
            <div className="add-form">
                <input
                    value={newItemValue}
                    type="text"
                    placeholder="Название литературы..."
                    className="add-input"
                    onChange={(e) => {
                        const newVal = e.target.value;
                        setNewItemValue(newVal);
                    }}
                />
                <select className="item-control"
                        value={DEFAULT_LITERATURE_TYPE}
                        onChange={(e) => {
                            setTypeValue(e.target.value as LiteratureType)
                        }}

                >
                    {
                        LITERATURE_TYPE_ORDER.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))
                    }
                </select>
                <button type="button" className="button add-button"
                        onClick={() => {
                            if (newItemValue === null || newItemValue === '') {
                                setIsEmptyValue(true);
                                return
                            }
                            pushItems(newItemValue);
                        }}
                >
                    Add new item
                </button>
            </div>
            {isLoadingList ? <div>Загрузка списка литературы...</div> : ''}
            {isEmptyValue ? <div>Введите текст</div> : ''}

            <Filtration sortOrGroup={sortOrGroup} onChange={setSortOrGroup}/>

            <div className={styles.grid}>
                {isLoadingList ? (
                    <div>Загрузка списка...</div>
                ) : sortedItems && sortedItems.length > 0 ? (
                    sortedItems.map((item) => (
                        <Item
                            itemInfo={item}
                            key={item.id}
                            onRemove={removeItem}
                        />
                    ))
                ) : (
                    <div>Литературы нету</div>
                )}
            </div>
        </>
    )
}



