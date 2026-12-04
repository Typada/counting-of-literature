export const LITERATURE_SORT = {
    date: 'Дата добавления',
    group: 'Группировать по типу',
    named: 'По алфавиту А-Я',
} as const

export type LITERATURE_SORT_TYPE = (typeof LITERATURE_SORT)[ keyof typeof LITERATURE_SORT];

export const DEFAULT_LITERATURE_SORT: LITERATURE_SORT_TYPE = LITERATURE_SORT.group;

export const LITERATURE_SORT_ORDER: LITERATURE_SORT_TYPE[] = Object.values(LITERATURE_SORT)