// expect: no-restricted-syntax
declare const logger: { info: (message: string, fields: object) => void };
export const logLogin = (password: string) => logger.info('login', { password });
