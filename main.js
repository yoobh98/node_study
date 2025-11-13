const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const compression = require('compression');
const topicRouter = require('./routes/topic');
const indexRouter = require('./routes/index');
const authRouter = require('./routes/auth');
const helmet = require('helmet');
const mysql = require('mysql');
var session = require('express-session');
var FileStore = require('session-file-store')(session);

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // 집 : root, 회사 : ybh
    password: '1234',
    database: 'node_test',
    charset: 'utf8mb4',
});

app.use(helmet());
app.use(express.static('public'));
app.use(bodyParser.urlencoded());
app.use(compression());
app.use(
    session({
        secure: true, // https 에서만
        HttpOnly: true, // js 방지
        secret: 'keyboard cat',
        resave: false,
        saveUninitialized: true,
        store: new FileStore(),
    }),
);

app.get(/.*/, function (req, res, next) {
    db.query('SELECT * FROM topics', (err, topics) => {
        if (err) {
            next(err);
        } else {
            req.list = topics;
            next();
        }
    });
});

app.use('/', indexRouter);
app.use('/topic', topicRouter);
app.use('/auth', authRouter);

app.use(function (req, res, next) {
    res.status(404).send('Sorry cant find that !');
});

app.use(function (err, req, res, next) {
    console.error(err.stack);
    res.status(500).send('Somthing Broke !');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
