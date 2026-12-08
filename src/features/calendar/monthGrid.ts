export interface YearMonth {
    year: number;
    /** 1-12 */
    month: number;
}

/** Leading nulls for the empty weekday cells, then the day numbers. */
export const monthCells = ({ year, month }: YearMonth): (number | null)[] => {
    const firstWeekday = new Date(year, month - 1, 1).getDay();
    const dayCount = new Date(year, month, 0).getDate();
    return [
        ...Array<null>(firstWeekday).fill(null),
        ...Array.from({ length: dayCount }, (_, i) => i + 1),
    ];
};

export const shiftMonth = ({ year, month }: YearMonth, delta: number): YearMonth => {
    const date = new Date(year, month - 1 + delta, 1);
    return { year: date.getFullYear(), month: date.getMonth() + 1 };
};

export const toggleDone = <T extends { id: number; done: boolean }>(events: readonly T[], id: number): T[] =>
    events.map(event => (event.id === id ? { ...event, done: !event.done } : event));
