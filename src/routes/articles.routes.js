import { Router } from 'express';
import { getArticles, createArticle } from '../controllers/articles.controller.js';
import { auth } from '../middlewares/auth.middleware.js';

const r = Router();
r.get('/', getArticles);
r.post('/', auth, createArticle);
export default r;