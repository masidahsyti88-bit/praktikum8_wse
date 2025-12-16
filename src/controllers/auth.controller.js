export const me = (req, res) => {
    res.json({
        success: true,
        data: {
            id: req.user.id,
            email: req.user.email,
            role: req.user.role
        }
    });
};