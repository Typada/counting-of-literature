import {useState} from "react";
import {
    LITERATURE_TYPE_ORDER,
    LITERATURE_TYPES,
    type LiteratureType,
    type OneLiteratureItemData
} from "../constants/literature-types.ts";
import {calcAmount} from "../utils/calcAmount.ts";

type Props = {
    itemInfo: OneLiteratureItemData;
    onRemove: (id: string) => void
};

export function Item({itemInfo, onRemove}: Props) {

    const [type, setType] = useState<LiteratureType>(itemInfo.type);
    const [smValue, setSmValue] = useState<string>('');
    const amount = calcAmount(type, Number(smValue) || 0)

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
                <span className="item-badge">{type}</span>
            </div>

            <div className="item-field">
                <label className="item-label">Тип:</label>
                <select className="item-control"
                        value={type}
                        onChange={(e) => {
                            setType(e.target.value as LiteratureType)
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
                type !== LITERATURE_TYPES.publication ?
                    <>
                        <div className="item-row">
                            <label className="item-label">Размер (sm):</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="item-control item-input-num"
                                onChange={(e) => {
                                    const newSm = e.target.value;
                                    setSmValue(newSm);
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
                                    const newSm = e.target.value;
                                    setSmValue(newSm);
                                }}
                            />
                        </div>
                    </>
            }
        </div>
    );
}