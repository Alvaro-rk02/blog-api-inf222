const express = require('express');
const app = express();
app.use(express.json());

let articles = [];
let id = 1;

app.post('/api/articles', (req, res) => {
    const article = { id: id++, ...req.body };
    articles.push(article);
    res.status(201).json(article);
});

app.get('/api/articles', (req, res) => {
    res.json(articles);
});

app.get('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id == req.params.id);
    if (!article) return res.status(404).send("Not found");
    res.json(article);
});

app.put('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id == req.params.id);
    if (!article) return res.status(404).send("Not found");
    Object.assign(article, req.body);
    res.json(article);
});

app.delete('/api/articles/:id', (req, res) => {
    articles = articles.filter(a => a.id != req.params.id);
    res.send("Deleted");
});

app.get('/api/articles/search', (req, res) => {
    const q = req.query.query;
    const result = articles.filter(a =>
        a.titre?.includes(q) || a.contenu?.includes(q)
    );
    res.json(result);
});

app.listen(3000, () => console.log("Server running on port 3000"));
