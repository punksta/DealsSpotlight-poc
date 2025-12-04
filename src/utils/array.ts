

export function pickRandomElement(array: readonly []): undefined;
export function pickRandomElement<T>(array: readonly [T, ...T[]]): T;
export function pickRandomElement<T>(array: readonly T[]): T | undefined;
export function pickRandomElement<T>(array: readonly T[]): T | undefined {
    return array.length
        ? array[getRandomInt(array.length)]
        : undefined;
}


export const getRandomInt = (max: number) =>
    Math.floor(Math.random() * max);
