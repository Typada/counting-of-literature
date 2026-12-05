import {useEffect, useMemo, useState} from "react";
import {Item} from "./Item.tsx";
import {createItem, deleteItem, getItems, updateItem} from "../dal/api.ts";
import {MessagePopup} from "./MessagePopup.tsx";
import styles from './BookList.module.css'
import {Filtration} from "./Filtration.tsx";
import {
    LITERATURE_TYPE_ORDER,
    DEFAULT_LITERATURE_TYPE,
    type LiteratureType,
    type OneLiteratureItemData
} from "../constants/literature-types.ts";
import {DEFAULT_LITERATURE_SORT, LITERATURE_SORT, type LITERATURE_SORT_TYPE} from "../constants/literature-sort.ts";

export function BookList() {

    const [books, setBooks] = useState<Array<OneLiteratureItemData>>([]);
    const [newItemValue, setNewItemValue] = useState<string>('');
    const [isEmptyValue, setIsEmptyValue] = useState<boolean | null>(null);
    const [isAdding, setIsAdding] = useState<boolean>(false);
    const [isLoadingList, setIsLoadingList] = useState<boolean>(true);
    const [isErrorOnLoadList, setIsErrorOnLoadList] = useState<boolean>(false);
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
        getItems()
            .then(res => setBooks(res))
            .catch(e => {
                setIsErrorOnLoadList(true)
                console.error(e)
            })
            .finally(() => setIsLoadingList(false))
    }, [])

    const removeItem = async (id: string) => {
        try {
            await deleteItem(id);
            setBooks((prev) => {
                return prev.filter((book) => book.id !== id)
            })
        } catch (e) {
            console.error(e)
        }
    }

    async function pushItems(item: string | null): Promise<void> {
        if (isAdding) return;

        setIsAdding(true);

        try {
            const createdBook = await createItem(item, typeValue);

            setBooks((prevBooks) => {
                return [...prevBooks, createdBook]
            });

            setNewItemValue("")
            setIsEmptyValue(false)
        } finally {
            setIsAdding(false);
        }
    }

    async function updateItemType(id: string, newType: string): Promise<void> {
        try {
            const update = await updateItem(id, newType);
            setBooks((prev) => {
                return prev.map((b) => (b.id === id ? update : b))
            })
        } catch (e) {
            console.error(e)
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
            {isErrorOnLoadList ? <div>Ошибка загрузки списка</div> : ''}
            {isEmptyValue ? <div>Введите текст</div> : ''}

            <Filtration sortOrGroup={sortOrGroup} onChange={setSortOrGroup}/>


            <div className={styles.grid}>
                {isLoadingList ? (
                    <div>Загрузка списка литературы...</div>
                ) : isErrorOnLoadList ? (
                    <div>Ошибка загрузки списка</div>
                ) : books.length === 0 ? (
                    <div>Литературы нет</div>
                ) : (
                    sortedItems.map((item) => (
                        <Item
                            itemInfo={item}
                            key={item.id}
                            onRemove={removeItem}
                            onUpdateItemType={updateItemType}
                        />
                    ))
                )}
            </div>
        </>
    )
}



