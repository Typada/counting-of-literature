import {type LiteratureType} from "../constants/literature-types.ts";
import {PIECES_PER_CM_BY_TYPE} from "../constants/pieces-per-cm.ts";

export const calcAmount = (type: LiteratureType, cm: number) => {
    return Math.round(PIECES_PER_CM_BY_TYPE[type] * cm);
}