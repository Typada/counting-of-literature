import {useState} from "react";
import {
    isLiteratureType,
    type ItemPatch,
    LITERATURE_TYPES,
    type OneLiteratureData, SELECTABLE_LITERATURE_TYPES
} from "../../constants/literature-types.ts";
import {calcAmount} from "../../utils/calcAmount.ts";
import {AcceptRemoveModal} from "../modals-and-popup/AcceptRemoveModal.tsx";

type Props = {
    itemInfo: OneLiteratureData;
    onRemove: (id: string) => void
    onUpdate: (id: string, patch: ItemPatch) => void
};

export function Item({itemInfo, onRemove, onUpdate}: Props) {
    const isPublication = itemInfo.type === LITERATURE_TYPES.publication

    const [cmValue, setCmValue] = useState<string>(itemInfo.stackOrQuantity?.toString() ?? '');

    const [isOpen, setIsOpen] = useState<boolean>(false)
    const amount = calcAmount(itemInfo.type, Number(cmValue) || 0)

    const acceptRemove = (isAccept: boolean) => {
        if (!isAccept) {
            setIsOpen(false)
            return
        }

        onRemove?.(itemInfo.id)
    }

    return (
        <>
            <AcceptRemoveModal isOpen={isOpen} onAcceptRemove={acceptRemove}/>
            <div className="item-card">
                <div className="item-header">
                    <span className="item-name">{itemInfo.name}</span>
                    <span className="item-badge">{itemInfo.type}</span>
                </div>

                <div className="item-field">
                    <label className="item-label">Тип:</label>
                    <select className="item-control"
                            value={itemInfo.type}
                            onChange={(e) => {
                                const next = e.target.value;
                                if (isLiteratureType(next)) {
                                    onUpdate(itemInfo.id, {type: next})
                                }
                            }}

                    >
                        {
                            SELECTABLE_LITERATURE_TYPES.map((type) => (
                                    <option key={type} value={type}>{type}</option>
                                ))
                        }
                    </select>
                </div>
                {
                    !isPublication ?
                        <>
                            <div className="item-row">
                                <label className="item-label">{isPublication ? 'Кол-во' : 'Размер (cm):'}</label>
                                <input
                                    type="number"
                                    min={0}
                                    placeholder="0"
                                    className="item-control item-input-num"
                                    value={cmValue}
                                    onChange={(e) => setCmValue(e.target.value)}
                                    onBlur={() => {
                                        if (cmValue === '') return
                                        const num = Number(cmValue)
                                        if (Number.isNaN(num) || num === itemInfo.stackOrQuantity) return
                                        onUpdate(itemInfo.id, {stackOrQuantity: num})
                                    }}
                                />
                            </div>

                            {!isPublication && (
                                <div className="item-row">
                                    <label className="item-label">Итог - шт</label>
                                    <div>{amount}</div>
                                </div>
                            )}
                        </>
                        :
                        <>
                            <div className="item-row">
                                <label className="item-label">Кол-во</label>
                                <input
                                    value={cmValue}
                                    min={0}
                                    type="number"
                                    placeholder="0"
                                    className="item-control item-input-num"
                                    onChange={(e) => {
                                        const newCm = e.target.value;
                                        setCmValue(newCm);
                                    }}
                                    onBlur={() => {
                                        if (cmValue === '') return
                                        const num = Number(cmValue)
                                        if (Number.isNaN(num) || num === itemInfo.stackOrQuantity) return
                                        onUpdate(itemInfo.id, {stackOrQuantity: num});
                                    }}
                                />
                            </div>
                        </>
                }
                <button className={"button button-remove"}
                        onClick={() => {
                            setIsOpen(true)
                        }}>
                    Удалить
                </button>
            </div>
        </>
    );
}