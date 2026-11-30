export const TODO = 'TODO_CLIENT' as const;
export type Todo<T> = T | typeof TODO;
export const isTodo = (v: unknown): v is typeof TODO => v === TODO;
