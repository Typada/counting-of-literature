import {
    DEFAULT_LITERATURE_TYPE,
    type LiteratureType,
    SELECTABLE_LITERATURE_TYPES
} from "../../constants/literature-types.ts";
import {useState} from "react";
import {useBooks} from "./hooks/useBooks.tsx";

export function AddForm() {
    const [newBookName, setNewItemValue] = useState<string>('');
    const [typeValue, setTypeValue] = useState<LiteratureType>(DEFAULT_LITERATURE_TYPE);
    const {create} = useBooks();
    const [isEmptyValue, setIsEmptyValue] = useState<boolean | null>(null);

    return (
        <>
            {isEmptyValue ? <div>Введите текст</div> : ''}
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
                            create(newBookName, typeValue);
                        }}
                >
                    Добавить
                </button>
            </div>
        </>
    )
}