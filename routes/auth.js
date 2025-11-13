var express = require('express');
var router = express.Router();
const template = require('../lib/template');

var authData = {
    email: 'test1',
    password: '1',
    nickname: 'ybh',
};

router.get('/login', (req, res) => {
    var title = 'login';
    var formData = template.login();
    var list = template.list(req.list);
    var html = template.html(title, list, formData, '');
    res.send(html);
});

router.post('/login-process', (req, res) => {
    var post = req.body;
    var email = post.email;
    var password = post.password;
    if (email === authData.email && password === authData.password) {
        // success
        req.session.is_logined = true;
        req.session.nickname = authData.nickname;
        //  위 반영 작업을 바로 시작
        req.session.save(() => {
            res.redirect(`/`);
        });
    } else {
        res.send('no');
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        res.redirect('/');
    });
});

module.exports = router;
