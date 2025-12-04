
// waits for the specified number of milliseconds
// used for delaying execution in async functions
export const waitMs = (ms: number) => new Promise<void>(
    resolve => setTimeout(() => resolve(), ms)
)

export const debounce = <T extends (...args: any[]) => void>(
    func: T,
    delay: number,
    stopped?: () => boolean
): ((...args: Parameters<T>) => void) => {
    let timeoutId: ReturnType<typeof setTimeout> | null= null;

    return (...args: Parameters<T>) => {
        if (timeoutId) {
            clearTimeout(timeoutId);
        }

        timeoutId = setTimeout(() => {
            if (stopped && stopped()) {
                return;
            }
            func(...args);
            timeoutId = null;
        }, delay);
    };
};