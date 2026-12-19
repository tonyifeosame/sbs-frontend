// expect: no-restricted-globals
export const save = (value: string) => localStorage.setItem('access', value);
