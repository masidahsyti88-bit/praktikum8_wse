export const success = (res, data, message = 'OK') => {
    res.json({ success: true, message, data });
};

export const created = (res, data) => {
    res.status(201).json({ success: true, data });
};