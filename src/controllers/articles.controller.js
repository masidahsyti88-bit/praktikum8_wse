import * as repo from '../repositories/articles.repo.js';
import { created, success } from '../utils/response.js';

export const getArticles = (req, res) => {
    success(res, repo.findAll());
};

export const createArticle = (req, res) => {
    const article = repo.create({
        ...req.body,
        authorId: req.user.id
    });
    created(res, article);
};