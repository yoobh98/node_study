var express = require('express');
var parseurl = require('parseurl');
var session = require('express-session');

var app = express();

app.use(
    session({
        secret: 'keyboard cat', // 시크릿 키고
        resave: false, // 세션 저장소의 값을 저장하지 않음
        saveUninitialized: true, // 세션이 필요하기전까진 세션을 구동시키지 않는다
    }),
);

app.use(function (req, res, next) {
    if (!req.session.views) {
        req.session.views = {};
    }

    // get the url pathname
    var pathname = parseurl(req).pathname;

    // count the views
    req.session.views[pathname] = (req.session.views[pathname] || 0) + 1;

    next();
});

app.get('/foo', function (req, res, next) {
    res.send('you viewed this page ' + req.session.views['/foo'] + ' times');
});

app.get('/bar', function (req, res, next) {
    res.send('you viewed this page ' + req.session.views['/bar'] + ' times');
});

app.listen(3000, () => {
    console.log('session-3000');
});
// 일단 nodemon 사용? 도 나쁘지 않을지두
