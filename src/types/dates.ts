type Decrement = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100];
export type RepeatString<S extends string, N extends number> =
    N extends 1 ? S :
    `${S}${RepeatString<S, Decrement[N]>}`;

type TWO_DIGITS = RepeatString<`${number}`, 2>;
type FOUR_DIGITS = RepeatString<`${number}`, 4>;
type SIX_DIGITS = RepeatString<`${number}`, 6>;

type ISO_DATE = `${TWO_DIGITS}-${TWO_DIGITS}-${TWO_DIGITS}`;
type ISO_TIME = `${TWO_DIGITS}:${TWO_DIGITS}:${TWO_DIGITS}.${SIX_DIGITS}Z`;
export type ISO_DATETIME = `${ISO_DATE}T${ISO_TIME}`;

export type EPOCH = RepeatString<`${number}`, 13>;

export type DDMMYYYY = `${TWO_DIGITS}/${TWO_DIGITS}/${FOUR_DIGITS}`;
export type YYYYMMDD = `${FOUR_DIGITS}/${TWO_DIGITS}/${TWO_DIGITS}`;
