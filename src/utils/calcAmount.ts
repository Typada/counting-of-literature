import {type LiteratureType, MULTIPLIER_BY_TYPE} from "../constants/literature-types.ts";

export const calcAmount = (type: LiteratureType, sm: number) => {
    return MULTIPLIER_BY_TYPE[type] * sm;
}