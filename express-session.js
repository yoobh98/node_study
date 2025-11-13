var express = require('express');
var parseurl = require('parseurl');
var session = require('express-session');
var FileStore = require('session-file-store')(session);

var app = express();

app.use(
    session({
        secret: 'keyboard cat', // 시크릿 키고
        resave: false, // 세션 저장소의 값을 저장하지 않음
        saveUninitialized: true, // 세션이 필요하기전까진 세션을 구동시키지 않는다
        store: new FileStore(),
    }),
);

app.get('/session', function (req, res, next) {
    console.log(req.session);
    if (req.session.num === undefined) {
        req.session.num = 1;
    } else {
        req.session.num = req.session.num + 1;
    }
    res.send(`Views : ${req.session.num}`);
});

app.listen(3000, () => {
    console.log('session-3000 (boot:', new Date().toISOString(), ')');
});

// 일단 nodemon 사용? 도 나쁘지 않을지두 - 는 또 포트 점유되고 있어, 이게 제일 어려워 그냥 응?
