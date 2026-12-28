import {
    DEFAULT_LITERATURE_TYPE,
    type LiteratureType,
    SELECTABLE_LITERATURE_TYPES
} from "../../constants/literature-types.ts";
import {useState} from "react";
import {useBooks} from "./hooks/useBooks.tsx";

export function AddForm() {
    const [name, setName] = useState<string>('');
    const [itemType, setItemType] = useState<LiteratureType>(DEFAULT_LITERATURE_TYPE);
    const [isEmptyError, setIsEmptyError] = useState<boolean>(false)
    const {create, isPendingCreate} = useBooks();

    const submit = () => {
        const trimmed = name.trim()
        if (trimmed === '') {
            setIsEmptyError(true)
            return
        }
        create(trimmed, itemType)
        setName('')
    }

    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            submit()
        }}>
            {isEmptyError && <div>Введите текст</div>}

            <div className="add-form">
                <input
                    value={name}
                    type="text"
                    placeholder="Название литературы..."
                    className="add-input"
                    onChange={(e) => {
                        const newVal = e.target.value;
                        setName(newVal);
                    }}
                />
                <select className="item-control"
                        value={itemType}
                        onChange={(e) => {
                            setItemType(e.target.value as LiteratureType)
                        }}

                >
                    {
                        SELECTABLE_LITERATURE_TYPES.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))
                    }
                </select>
                <button type="submit" className="button add-button" disabled={isPendingCreate}>
                    Добавить
                </button>
            </div>
        </form>
    )
}