import { expect, it } from 'vitest'
import { countCharsApproach, dictApproach, splitByCharApproach } from './checkStrings';

it('should return true', () => {
    expect(dictApproach('abc', 'aabbcc')).toBe(true);
    expect(countCharsApproach('abc', 'aabbcc')).toBe(true);
    expect(splitByCharApproach('abc', 'aabbcc')).toBe(true);
});

it('should return false', () => {
    expect(dictApproach('abced', 'aabbcc')).toBe(false);
    expect(countCharsApproach('abced', 'aabbcc')).toBe(false);
    expect(splitByCharApproach('abced', 'aabbcc')).toBe(false);
});