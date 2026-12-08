import {useState} from "react";
import {
    isLiteratureType,
    LITERATURE_TYPE_ORDER,
    LITERATURE_TYPES, type LiteratureType,
    type OneLiteratureData
} from "../constants/literature-types.ts";
import {calcAmount} from "../utils/calcAmount.ts";

type Props = {
    itemInfo: OneLiteratureData;
    onRemove: (id: string) => void
    onUpdateItemType: (id: string, newType: LiteratureType) => void
};

export function Item({itemInfo, onRemove, onUpdateItemType}: Props) {
    const [cmValue, setCmValue] = useState<string>('');
    const amount = calcAmount(itemInfo.type, Number(cmValue) || 0)

    const remove = () => {
        onRemove?.(itemInfo.id)
    }

    return (
        <div className="item-card">
            <button className={"button button-remove"}
                    onClick={remove}>
                Удалить
            </button>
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
                            if(isLiteratureType(next)) onUpdateItemType(itemInfo.id, next as LiteratureType)
                        }}

                >
                    {
                        LITERATURE_TYPE_ORDER.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))
                    }
                </select>
            </div>
            {
                itemInfo.type !== LITERATURE_TYPES.publication ?
                    <>
                        <div className="item-row">
                            <label className="item-label">Размер (cm):</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="item-control item-input-num"
                                onChange={(e) => {
                                    const newCm = e.target.value;
                                    setCmValue(newCm);
                                }}
                            />
                        </div>
                        <div className="item-row">
                            <label className="item-label">Итог - шт</label>
                            <div>{amount}</div>
                        </div>
                    </>
                    :
                    <>
                        <div className="item-row">
                            <label className="item-label">Кол-во</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="item-control item-input-num"
                                onChange={(e) => {
                                    const newCm = e.target.value;
                                    setCmValue(newCm);
                                }}
                            />
                        </div>
                    </>
            }
        </div>
    );
}