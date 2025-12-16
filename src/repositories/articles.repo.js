import { read, write } from '../utils/jsonDb.js';
import { nanoid } from 'nanoid';

export const findAll = () => read('articles.json');

export const create = (data) => {
    const articles = read('articles.json');
    const article = { id: nanoid(), ...data };
    articles.push(article);
    write('articles.json', articles);
    return article;
};