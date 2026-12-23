// Em inglês, todos os endereços começam por /en.
export const BASE = globalThis.document?.documentElement.lang.startsWith('en') ? '/en' : '';
