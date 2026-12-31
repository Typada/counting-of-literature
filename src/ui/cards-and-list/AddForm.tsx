import {
    SELECTABLE_LITERATURE_TYPES
} from "../../constants/literature-types.ts";
import {useBooks} from "./hooks/useBooks.tsx";
import {useForm} from "react-hook-form";
import {type AddItemForm, addItemSchema} from "../../constants/schemas/addItemSchema.ts";
import {zodResolver} from "@hookform/resolvers/zod";

export function AddForm() {
    const {create, isPendingCreate, isErrorCreate} = useBooks();
    const {register, handleSubmit, reset,  formState: {errors}} = useForm<AddItemForm>({
        resolver: zodResolver(addItemSchema)
    })


    const onSubmit = (data: AddItemForm) => {
        create(data.name, data.type, () => reset())
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>

            {errors.name && <div>{errors.name.message}</div>}
            {isErrorCreate && <div>Не удалось добавить публикацию. Пожалуйста попробуйте позже</div>}

            <div className="add-form">
                <input
                    {...register('name')}
                    type="text"
                    placeholder="Название литературы..."
                    className="add-input"
                />
                <select className="item-control"
                        {...register('type')}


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