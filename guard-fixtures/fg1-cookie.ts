// expect: no-restricted-syntax
export const setCookie = () => {
  document.cookie = 'session=abc';
};
