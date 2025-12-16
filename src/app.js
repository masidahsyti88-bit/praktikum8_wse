import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3000;
const JWT_SECRET = 'praktikum8_secret';

// ================= DATA (IN-MEMORY) =================
let users = [];
let articles = [];
let articleId = 1;

// ================= MIDDLEWARE =================
const auth = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) {
        return res.status(401).json({ success: false, message: 'Token required' });
    }

    try {
        const token = header.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// ================= AUTH =================
app.post('/api/auth/register', async(req, res) => {
    const { email, password, role = 'user' } = req.body;

    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'User exists' });
    }

    const hashed = await bcrypt.hash(password, 10);
    users.push({ id: users.length + 1, email, password: hashed, role });

    res.status(201).json({ success: true, message: 'Registered' });
});

app.post('/api/auth/login', async(req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(401).json({ message: 'Invalid login' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        return res.status(401).json({ message: 'Invalid login' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role },
        JWT_SECRET, { expiresIn: '1h' }
    );

    res.json({ success: true, token });
});

app.get('/api/auth/me', auth, (req, res) => {
    res.json({ success: true, user: req.user });
});

// ================= ARTICLES =================
app.get('/api/articles', (req, res) => {
    res.json({ success: true, data: articles });
});

app.post('/api/articles', auth, (req, res) => {
    const { title, content } = req.body;

    const article = {
        id: articleId++,
        title,
        content,
        authorId: req.user.id,
        authorEmail: req.user.email
    };

    articles.push(article);
    res.status(201).json({ success: true, data: article });
});

app.put('/api/articles/:id', auth, (req, res) => {
    const article = articles.find(a => a.id == req.params.id);
    if (!article) {
        return res.status(404).json({ message: 'Article not found' });
    }

    if (article.authorId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden' });
    }

    article.title = req.body.title ? ? article.title;
    article.content = req.body.content ? ? article.content;

    res.json({ success: true, data: article });
});

app.delete('/api/articles/:id', auth, (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Admin only' });
    }

    articles = articles.filter(a => a.id != req.params.id);
    res.json({ success: true, message: 'Deleted' });
});

// ================= SYSTEM =================
app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

// ================= START =================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});