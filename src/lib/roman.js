const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

/** Chapter numeral for a position in a list: 0 → "I." */
export const roman = (index) => `${NUMERALS[index] ?? index + 1}.`
