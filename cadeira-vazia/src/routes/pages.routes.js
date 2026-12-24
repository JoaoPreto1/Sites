import { Router } from 'express';
export default Router();
export const notFoundPage = (req, res) => res.status(404).json({ error: 'x' });
