export function calculate(expression: string): number | null {
    const tokens = expression.match(/\d+(?:\.\d+)?|[+\-x/]/g)
    // нужно нечётное количество: число, оператор, число, ...
    if (!tokens || tokens.length % 2 === 0) return null

    const nums: number[] = [Number(tokens[0])]
    const ops: string[] = []

    // проход 1: сразу считаем x и /, остальное откладываем
    for (let i = 1; i < tokens.length; i += 2) {
        const op = tokens[i]
        const n = Number(tokens[i + 1])
        if (op === 'x') {
            nums[nums.length - 1] *= n
        } else if (op === '/') {
            if (n === 0) return null          // деление на ноль
            nums[nums.length - 1] /= n
        } else {
            ops.push(op)
            nums.push(n)
        }
    }

    // проход 2: слева направо + и -
    let result = nums[0]
    ops.forEach((op, i) => {
        result = op === '+' ? result + nums[i + 1] : result - nums[i + 1]
    })
    return result
}