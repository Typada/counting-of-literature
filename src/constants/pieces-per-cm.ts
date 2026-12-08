import {LITERATURE_TYPES, type LiteratureType} from "./literature-types.ts";

export const PIECES_PER_CM_BY_TYPE: Record<LiteratureType, number> = {
    [LITERATURE_TYPES.booklet]: 84,
    [LITERATURE_TYPES.card]: 26,
    [LITERATURE_TYPES.publication]: 0
}