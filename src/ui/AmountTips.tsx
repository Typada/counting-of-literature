import "./AmountTips.css";
import {
    LITERATURE_TYPE_ORDER, LITERATURE_TYPES,
} from "../constants/literature-types.ts";
import {PIECES_PER_CM_BY_TYPE} from "../constants/pieces-per-cm.ts";

export default function AmountTips() {
    return (
        <div className="amount-tips">
            <h3>Amount Tips</h3>

            {
                LITERATURE_TYPE_ORDER.filter(type => type !== LITERATURE_TYPES.publication)
                    .map((type) => (
                        <div key={type} className="amount-tip">
                            <span className="amount-tip-type">{type}</span>
                            <span> --- </span>
                            <span className="amount-tip-value">{PIECES_PER_CM_BY_TYPE[type]}</span>
                        </div>
                    ))
            }
        </div>
    )
}