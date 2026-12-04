import styles from './Filtration.module.css'
import clsx from 'clsx'
import {LITERATURE_SORT_ORDER, type LITERATURE_SORT_TYPE} from "../constants/literature-sort.ts";

type Props = {
    sortOrGroup: LITERATURE_SORT_TYPE;
    onChange: (value: LITERATURE_SORT_TYPE) => void;
}

export const Filtration = ({ sortOrGroup, onChange }: Props) => {
    const className = clsx(styles.filtration, 'item-control');

    return (
        <select
            className={className}
            value={sortOrGroup}
            onChange={(e) => onChange(e.target.value as LITERATURE_SORT_TYPE)}
        >
            {
                LITERATURE_SORT_ORDER.map((sort) => {
                    return <option key={sort} value={sort}>{sort}</option>
                })
            }
        </select>
    );
};