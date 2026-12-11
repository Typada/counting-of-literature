import {LITERATURE_TYPES, type LiteratureType} from "./literature-types.ts";

export const PIECES_PER_CM_BY_TYPE: Record<LiteratureType, number> = {
    [LITERATURE_TYPES.booklet]: 84,
    [LITERATURE_TYPES.card]: 26,
    [LITERATURE_TYPES.publication]: 0,
    [LITERATURE_TYPES.goodNews]: 9,
    [LITERATURE_TYPES.happyLiveForever]: 12,
    [LITERATURE_TYPES.stackOfCards]: 390,
    [LITERATURE_TYPES.stackOfCardsForPreach]: 436
}