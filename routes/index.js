const express = require('express');
const router = express.Router();
const template = require('../lib/template');

router.get('/', (req, res) => {
    var title = 'Welcome';
    var data = 'Hello, Node.js';
    var list = template.list(req.list);
    var control = `
        <a href="/topic/create">create</a>
    `;
    var html = template.html(title, list, data, control);
    res.send(html);
});

module.exports = router;
