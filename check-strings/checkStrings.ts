export function dictApproach(shortString: string, longString: string) {
    const longStringDict: Record<string, number> = {};

    for (const char of longString) {
        longStringDict[char] = (longStringDict[char] || 0) + 1;
    }

    for (const char of shortString) {
        if (!longStringDict[char] || --longStringDict[char] < 0) {
            return false;
        }
    }

    return true;
}

export function countCharsApproach(shortString: string, longString: string) {
    const countChar = (str: string, char: string) => str.split('').filter(c => c === char).length;

    return Array.from(new Set(shortString)).every(char =>
        countChar(shortString, char) <= countChar(longString, char)
    );
}

export function splitByCharApproach(shortString: string, longString: string) {
    return Array.from(new Set(shortString)).every(char => {
        const needed = shortString.split(char).length - 1;
        const available = longString.split(char).length - 1;
        return needed <= available;
    });
}
