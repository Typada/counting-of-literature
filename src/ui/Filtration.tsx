import styles from './Filtration.module.css'
import clsx from 'clsx'

type Props = {
    sortOrGroup: string;
    onChange: (value: string) => void;
}

export const Filtration = ({ sortOrGroup, onChange }: Props) => {
    const className = clsx(styles.filtration, 'item-control');

    return (
        <select
            className={className}
            value={sortOrGroup}
            onChange={(e) => onChange(e.target.value)}
        >
            <option value="Date">По дате добавления</option>
            <option value="Group">Группировать по типу</option>
            <option value="Named">По названию</option>
        </select>
    );
};