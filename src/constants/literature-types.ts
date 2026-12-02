export const LITERATURE_TYPES = {
    publication: 'Публикации',
    card: 'Визитка',
    booklet: 'Буклет',
} as const

export type LiteratureType =
    (typeof LITERATURE_TYPES)[ keyof typeof LITERATURE_TYPES]

export const LITERATURE_TYPE_ORDER: LiteratureType[] =
    Object.values(LITERATURE_TYPES)