import clsx from "clsx";
import "./AcceptRemoveModal.css";

type Props = {
    onAcceptRemove: (isAccept: boolean) => void;
    isOpen: boolean;
}

export function AcceptRemoveModal({onAcceptRemove, isOpen}: Props) {

    const className = clsx({
        '_open': isOpen,
        'modal': true,
    })
    return (
        <div className={className}>
            <div className="modal-content">
                <p>Вы уверены, что хотите удалить эту запись?</p>
                <button className="button button-remove" onClick={() => {
                    onAcceptRemove(true);

                }}>Удалить
                </button>
                <button className="button button-cancel" onClick={() => {
                    onAcceptRemove(false);
                }}>Отмена
                </button>
            </div>
        </div>
    )
}