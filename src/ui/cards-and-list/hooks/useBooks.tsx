import {
    type ItemPatch,
    LITERATURE_TYPE_ORDER,
    type LiteratureType,
    type OneLiteratureData
} from "../../../constants/literature-types.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {BOOKS_KEY} from "../../../dal/config.ts";
import {createItem, deleteBook, getItems, updateItem} from "../../../dal/api.ts";
import {useMemo} from "react";
import {LITERATURE_SORT, type LITERATURE_SORT_TYPE} from "../../../constants/literature-sort.ts";

export function useBooks(sortOrGroup?: LITERATURE_SORT_TYPE) {
    const queryClient = useQueryClient()

    const {isPending, isError, data} = useQuery({
        queryKey: BOOKS_KEY,
        queryFn: getItems,
    });

    const createMutation = useMutation({
        mutationFn: ({name, type}: { name: string, type: LiteratureType }) => createItem(name, type),
        onSuccess: () => {
            return queryClient.invalidateQueries({queryKey: BOOKS_KEY})
        }
    })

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

    const updateBookMutation = useMutation({
        mutationFn: ({id, patch}: { id: string, patch: ItemPatch }) => updateItem(id, patch),
        onSuccess: () => queryClient.invalidateQueries({queryKey: BOOKS_KEY})
    })

    return {
        isPendingBooks: isPending,
        isErrorBooks: isError,
        isPendingCreate: createMutation.isPending,
        isErrorCreate: createMutation.isError,
        data: sortedBooks,
        remove: (id: string) => removeMutation.mutate(id),
        update: (id: string, patch: ItemPatch) => updateBookMutation.mutate({id, patch}),
        create: (name: string, type: LiteratureType, onSuccess: ()=> void) => createMutation.mutate({name, type}, {onSuccess})
}
}