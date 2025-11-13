const express = require('express');
const router = express.Router();
const template = require('../lib/template');
const auth = require('../lib/auth');

router.get('/', (req, res) => {
    console.log(req.session);
    var title = 'Welcome';
    var data = 'Hello, Node.js';
    var list = template.list(req.list);
    var control = `
        <a href="/topic/create">create</a>
    `;
    var html = template.html(title, list, data, control, auth.loginStatusUI(req, res));
    res.send(html);
});

module.exports = router;
