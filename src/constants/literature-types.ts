import {BOOKLET_COUNT, CARD_COUNT} from "./defaultSm.ts";

export type OneLiteratureItemData = {
    name: string;
    type: LiteratureType;
    id: string,
    createdAt: string
};

export const LITERATURE_TYPES = {
    publication: 'Публикация',
    card: 'Визитка',
    booklet: 'Буклет',
} as const

export type LiteratureType =
    (typeof LITERATURE_TYPES)[ keyof typeof LITERATURE_TYPES]

export const LITERATURE_TYPE_ORDER: LiteratureType[] =
    Object.values(LITERATURE_TYPES)


export const isLiteratureType = (newType: string) => {
    return LITERATURE_TYPE_ORDER.some((type) => type === newType)
}

export const MULTIPLIER_BY_TYPE: Record<LiteratureType, number> = {
    [LITERATURE_TYPES.publication]: 0,
    [LITERATURE_TYPES.card]: CARD_COUNT,
    [LITERATURE_TYPES.booklet]: BOOKLET_COUNT,
}

export const DEFAULT_LITERATURE_TYPE: LiteratureType = LITERATURE_TYPES.publication