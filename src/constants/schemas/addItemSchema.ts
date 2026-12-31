import { z } from 'zod'
import {LITERATURE_TYPES} from "../literature-types.ts";

export const addItemSchema = z.object({
    name: z.string().trim().min(1, 'Введите название'),
    type: z.enum(LITERATURE_TYPES)
})

export type AddItemForm = z.infer<typeof addItemSchema>