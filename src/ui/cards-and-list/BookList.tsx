import {useMemo, useState} from "react";
import {Item} from "./Item.tsx";
import {createItem, deleteBook, getItems, updateItem} from "../../dal/api.ts";
// import {createItem, deleteBook, getItems, updateItem} from "../../dal/api-fake.ts";
import {MessagePopup} from "../modals-and-popup/MessagePopup.tsx";
import styles from './BookList.module.css'
import {Filtration} from "../Filtration.tsx";
import {
    DEFAULT_LITERATURE_TYPE,
    type ItemPatch,
    LITERATURE_TYPE_ORDER,
    type LiteratureType,
    type OneLiteratureData, SELECTABLE_LITERATURE_TYPES,
} from "../../constants/literature-types.ts";
import {DEFAULT_LITERATURE_SORT, LITERATURE_SORT, type LITERATURE_SORT_TYPE} from "../../constants/literature-sort.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {BOOKS_KEY} from "../../dal/config.ts";
import AmountTips from "../AmountTips.tsx";

export function BookList() {
    const queryClient = useQueryClient()

    const [newBookName, setNewItemValue] = useState<string>('');
    const [isEmptyValue, setIsEmptyValue] = useState<boolean | null>(null);
    const [typeValue, setTypeValue] = useState<LiteratureType>(DEFAULT_LITERATURE_TYPE);
    const [sortOrGroup, setSortOrGroup] = useState<LITERATURE_SORT_TYPE>(DEFAULT_LITERATURE_SORT);

    const {isPending, isError, data} = useQuery({
        queryKey: BOOKS_KEY,
        queryFn: getItems,
    });

    const sortedBooks: OneLiteratureData[] = useMemo(() => {
        if (!data) return [];
        const copy = [...data];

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
    }, [data, sortOrGroup]);

    const removeMutation = useMutation({
        mutationFn: deleteBook,
        onSuccess: () => queryClient.invalidateQueries({queryKey: BOOKS_KEY}),
    })

    const createMutation = useMutation({
        mutationFn: ({name, type}: { name: string, type: LiteratureType }) => createItem(name, type),
        onSuccess: () => {
            setNewItemValue('');
            setIsEmptyValue(false);
            return queryClient.invalidateQueries({queryKey: BOOKS_KEY})
        }
    })

    const updateBookMutation = useMutation({
        mutationFn: ({id, patch}: { id: string, patch: ItemPatch }) => updateItem(id, patch),
        onSuccess: () => queryClient.invalidateQueries({queryKey: BOOKS_KEY})
    })

    return (
        <>
            <AmountTips/>
            <MessagePopup isOpen={createMutation.isPending}/>

            <div className="add-form">
                <input
                    value={newBookName}
                    type="text"
                    placeholder="Название литературы..."
                    className="add-input"
                    onChange={(e) => {
                        const newVal = e.target.value;
                        setNewItemValue(newVal);
                    }}
                />
                <select className="item-control"
                        value={typeValue}
                        onChange={(e) => {
                            setTypeValue(e.target.value as LiteratureType)
                        }}

                >
                    {
                        SELECTABLE_LITERATURE_TYPES.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))
                    }
                </select>
                <button type="button" className="button add-button"
                        onClick={() => {
                            if (newBookName === null || newBookName === '') {
                                setIsEmptyValue(true);
                                return
                            }
                            createMutation.mutate({name: newBookName, type: typeValue});
                        }}
                >
                    Добавить
                </button>
            </div>
            {isEmptyValue ? <div>Введите текст</div> : ''}

            <Filtration sortOrGroup={sortOrGroup} onChange={setSortOrGroup}/>

            <div className={styles.grid}>
                {isPending ? (
                    <div>Загрузка списка литературы...</div>
                ) : isError ? (
                    <div>Ошибка загрузки списка</div>
                ) : data.length === 0 ? (
                    <div>Литературы нет</div>
                ) : (
                    sortedBooks.map((item) => (
                        <Item
                            itemInfo={item}
                            key={`${item.id}-${item.type}`}
                            onRemove={(id) => removeMutation.mutate(id)}
                            onUpdate={(id, patch: ItemPatch) => updateBookMutation.mutate({id, patch})}
                        />
                    ))
                )}
            </div>
        </>
    )
}


