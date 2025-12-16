import { nanoid } from 'nanoid';

export const correlationId = (req, res, next) => {
    const cid = nanoid();
    req.cid = cid;
    res.setHeader('x-correlation-id', cid);
    next();
};