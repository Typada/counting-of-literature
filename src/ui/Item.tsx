import {useState} from "react";
import {bucletCount, vizitcaCount} from "../constants/defaultCm.ts";
import type {LiteratureType} from "../constants/literature-types.ts";

export type OneLiteratureItemData = {
    name: string;
    type: LiteratureType;
    id: string,
    createdAt: string
};

type Props = {
    itemInfo: OneLiteratureItemData;
    onRemove: (id: string) => void
};

export function Item({itemInfo, onRemove}: Props) {

    const [selectValue, setSelectValue] = useState<string>(itemInfo.type);
    const [amount, setAmount] = useState<number>(0);
    const [smValue, setSmValue] = useState<string>('');

    function calcAmount(value: string, type: string) {
        if (type === 'Визитка') {
            setAmount(vizitcaCount * Number(value))
        }
        if (type === 'Буклет') {
            setAmount(bucletCount * Number(value))
        }
    }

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
                <span className="item-badge">{selectValue}</span>
            </div>

            <div className="item-field">
                <label className="item-label">Тип:</label>
                <select className="item-control"
                        defaultValue={itemInfo.type}
                        onChange={(e) => {
                            const newType = e.target.value;
                            calcAmount(smValue, newType)
                            setSelectValue(newType)
                        }}

                >
                    <option value="Публикация">Публикация</option>
                    <option value="Визитка">Визитка</option>
                    <option value="Буклет">Буклет / карточка для служения</option>
                </select>
            </div>
            {
                selectValue !== 'Публикация' ?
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
                                    calcAmount(newSm, selectValue)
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