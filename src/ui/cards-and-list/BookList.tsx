import {useState} from "react";
import {Item} from "./Item.tsx";
import {createItem} from "../../dal/api.ts";
// import {createItem, deleteBook, getItems, updateItem} from "../../dal/api-fake.ts";
import {MessagePopup} from "../modals-and-popup/MessagePopup.tsx";
import styles from './BookList.module.css'
import {Filtration} from "../Filtration.tsx";
import {
    DEFAULT_LITERATURE_TYPE,
    type ItemPatch,
    type LiteratureType,
    SELECTABLE_LITERATURE_TYPES,
} from "../../constants/literature-types.ts";
import {DEFAULT_LITERATURE_SORT, type LITERATURE_SORT_TYPE} from "../../constants/literature-sort.ts";
import {useMutation} from "@tanstack/react-query";
import {BOOKS_KEY} from "../../dal/config.ts";
import AmountTips from "../AmountTips.tsx";
import {useBooks} from "./hooks/useBooks.tsx";

export function BookList() {
    const [newBookName, setNewItemValue] = useState<string>('');
    const [isEmptyValue, setIsEmptyValue] = useState<boolean | null>(null);
    const [typeValue, setTypeValue] = useState<LiteratureType>(DEFAULT_LITERATURE_TYPE);
    const [sortOrGroup, setSortOrGroup] = useState<LITERATURE_SORT_TYPE>(DEFAULT_LITERATURE_SORT);
    const {data, isPending, isError, remove, update, queryClient} = useBooks(sortOrGroup);

    const createMutation = useMutation({
        mutationFn: ({name, type}: { name: string, type: LiteratureType }) => createItem(name, type),
        onSuccess: () => {
            setNewItemValue('');
            setIsEmptyValue(false);
            return queryClient.invalidateQueries({queryKey: BOOKS_KEY})
        }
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
                    data.map((item) => (
                        <Item
                            itemInfo={item}
                            key={`${item.id}-${item.type}`}
                            onRemove={(id) => remove(id)}
                            onUpdate={(id, patch: ItemPatch) => update(id, patch)}
                        />
                    ))
                )}
            </div>
        </>
    )
}


