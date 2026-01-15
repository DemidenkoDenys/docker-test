export const isDefined = (value: any): boolean => {
    return value !== null && value !== undefined;
}

export const isObject = (value: any) => {
    return (
        typeof value === 'object' &&
        !Array.isArray(value) &&
        value !== null
    );
}

export const isBetween = (from: number, value: number, to: number): boolean => {
    if (!isDefined(from) || !isDefined(to)) {
        return false;
    }
    return value > from && value < to;
}