import {useState} from "react";
import {Item} from "./Item.tsx";
// import {createItem, deleteBook, getItems, updateItem} from "../../dal/api-fake.ts";
import {MessagePopup} from "../modals-and-popup/MessagePopup.tsx";
import styles from './BookList.module.css'
import {Filtration} from "../Filtration.tsx";
import {
    type ItemPatch,
} from "../../constants/literature-types.ts";
import {DEFAULT_LITERATURE_SORT, type LITERATURE_SORT_TYPE} from "../../constants/literature-sort.ts";
import AmountTips from "../AmountTips.tsx";
import {useBooks} from "./hooks/useBooks.tsx";
import {AddForm} from "./AddForm.tsx";

export function BookList() {
    const [sortOrGroup, setSortOrGroup] = useState<LITERATURE_SORT_TYPE>(DEFAULT_LITERATURE_SORT);
    const {data, isPendingBooks, isErrorBooks, isPendingCreate, remove, update} = useBooks(sortOrGroup);

    return (
        <>
            <AmountTips/>
            <MessagePopup isOpen={isPendingCreate}/>
            <AddForm/>
            <Filtration sortOrGroup={sortOrGroup} onChange={setSortOrGroup}/>

            <div className={styles.grid}>
                {isPendingBooks ? (
                    <div>Загрузка списка литературы...</div>
                ) : isErrorBooks ? (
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



