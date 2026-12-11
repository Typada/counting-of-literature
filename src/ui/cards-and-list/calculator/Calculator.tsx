import {useEffect, useRef, useState} from "react";
import {calculate} from "../../../utils/calculate.ts";
import "./Calculator.css";
import clsx from "clsx";

export function Calculator() {
    const [value, setValue] = useState<string>('');
    const [isOpened, setIsOpened] = useState<boolean>(false);
    const wrapperRef = useRef<HTMLDivElement>(null)


    const classNameCalculator = clsx({
        'calculator': true,
        '_open': isOpened,
    })

    useEffect(() => {
        if (!isOpened) return

        const onPointerDown = (e: PointerEvent) => {
            if (e.target instanceof Node && !wrapperRef.current?.contains(e.target)) {
                setIsOpened(false)
            }
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpened(false)
        }

        document.addEventListener('pointerdown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
            document.removeEventListener('pointerdown', onPointerDown)
            document.removeEventListener('keydown', onKeyDown)
        }
    }, [isOpened])

    const MAIN_NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const OPERATORS = ['+', '-', 'x', '/'];

    const onNumberClick = (number: string) => {
        setValue(prev => prev + number)
    }

    const onOperatorClick = (op: string) => {
        setValue((prev) => {
            if (prev === '') return prev
            const last = prev.at(-1)
            if (last && OPERATORS.includes(last)) {
                return prev.slice(0, -1) + op
            }
            return prev + op
        })
    }

    const onResetClick = () => {
        setValue('')
    }

    const onBackspaceClick = () => {
        setValue((prev) => prev.slice(0, -1))
    }

    const onEqualClick = () => {
        const result = calculate(value)
        if (result === null) return
        setValue(String(result))
    }

    return (
        <div ref={wrapperRef}>
            <div className={classNameCalculator}>
                <h2 className="calculator__title">Calculator</h2>

                <div className="calculator__top" aria-live="polite">
                    {value || '0'}
                </div>

                <div className="calculator__middle">
                    <button type="button" className="calculator__reset" onClick={onResetClick}>
                        C
                    </button>
                    <button
                        type="button"
                        className="calculator__backspace"
                        aria-label="Стереть последний символ"
                        onClick={onBackspaceClick}
                    >
                        ⌫
                    </button>
                </div>

                <div className="calculator__main">
                    <div className="calculator__numbers">
                        {MAIN_NUMBERS.map((number) => (
                            <button
                                key={number}
                                type="button"
                                className="calculator__number"
                                onClick={() => onNumberClick(number)}
                            >
                                {number}
                            </button>
                        ))}
                    </div>

                    <div className="calculator__actions">
                        {OPERATORS.map((operator) => (
                            <button
                                key={operator}
                                type="button"
                                className="calculator__operator"
                                onClick={() => onOperatorClick(operator)}
                            >
                                {operator}
                            </button>
                        ))}
                        <button type="button" className="calculator__operator" onClick={onEqualClick}>
                            =
                        </button>
                    </div>
                </div>
            </div>
            <button type="button" className="mobile-calc-open"
                    onClick={() => setIsOpened(!isOpened)}
            >
                Calc
            </button>
        </div>
    )
}