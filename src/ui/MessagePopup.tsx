import styles from './MessagePopup.module.css'
import clsx from "clsx";

type Props = {
    isOpen: boolean
}

export function MessagePopup({isOpen}: Props) {
    const className = clsx({
        [styles.popup]: true,
        [styles._active]: isOpen
    })
    return (
        <div className={className}>
            Идет добавление...
        </div>
    )
}