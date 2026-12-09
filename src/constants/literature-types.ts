export type OneLiteratureData = {
    name: string;
    type: LiteratureType;
    id: string,
    createdAt: string,
    stackOrQuantity?: number
};

export type ItemPatch = Partial<Omit<OneLiteratureData, 'id'>>

export const LITERATURE_TYPES = {
    publication: 'Публикация',
    card: 'Визитка',
    booklet: 'Буклет',
} as const

export type LiteratureType =
    (typeof LITERATURE_TYPES)[ keyof typeof LITERATURE_TYPES]

export const LITERATURE_TYPE_ORDER: LiteratureType[] =
    Object.values(LITERATURE_TYPES)


export const isLiteratureType = (newType: string): newType is LiteratureType => {
    return LITERATURE_TYPE_ORDER.some((type) => type === newType)
}

export const DEFAULT_LITERATURE_TYPE: LiteratureType = LITERATURE_TYPES.publication