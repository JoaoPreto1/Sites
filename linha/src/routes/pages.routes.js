import { Router } from 'express';

export function notFoundPage(req, res) {
  res.status(404).type('html').send('<!doctype html><title>Não encontrado</title>');
}

export default Router();
