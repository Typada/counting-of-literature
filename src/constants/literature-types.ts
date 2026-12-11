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
    happyLiveForever: 'Радуйтесь',
    goodNews: 'Добрая весть',
    card: 'Визитка',
    booklet: 'Буклет',
    stackOfCards: 'Пачка визиток',
    stackOfCardsForPreach: 'Пачка карточек для служения',
} as const

export type LiteratureType =
    (typeof LITERATURE_TYPES)[ keyof typeof LITERATURE_TYPES]

export const LITERATURE_TYPE_ORDER: LiteratureType[] =
    Object.values(LITERATURE_TYPES)

export const SELECTABLE_LITERATURE_TYPES: readonly LiteratureType[] = [
    LITERATURE_TYPES.publication,
    LITERATURE_TYPES.card,
    LITERATURE_TYPES.booklet,
    LITERATURE_TYPES.goodNews,
    LITERATURE_TYPES.happyLiveForever,
]


export const isLiteratureType = (newType: string): newType is LiteratureType => {
    return LITERATURE_TYPE_ORDER.some((type) => type === newType)
}

export const DEFAULT_LITERATURE_TYPE: LiteratureType = LITERATURE_TYPES.publication