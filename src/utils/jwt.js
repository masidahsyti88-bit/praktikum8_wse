import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signAccessToken = (payload) =>
    jwt.sign(payload, env.accessSecret, { expiresIn: '15m' });

export const verifyToken = (token) =>
    jwt.verify(token, env.accessSecret);