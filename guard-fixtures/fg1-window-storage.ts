// expect: no-restricted-properties
export const read = () => window.sessionStorage.getItem('access');
