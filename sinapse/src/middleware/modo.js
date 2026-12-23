import { cookie, validationResult } from 'express-validator';

// O modo escolhido (fios ou vidro) vem numa cookie, para a página já sair certa do servidor.
export const lerModo = [
  (req, res, next) => {
    const par = (req.headers.cookie ?? '').split(';').map((c) => c.trim().split('=')).find(([n]) => n === 'modo');
    req.cookies = { modo: par?.[1] };
    next();
  },
  cookie('modo').isIn(['fios', 'vidro']),
  (req, res, next) => {
    res.locals.modo = validationResult(req).isEmpty() ? req.cookies.modo : 'fios';
    res.vary('Cookie');
    next();
  },
];
