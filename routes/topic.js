var express = require('express');
var router = express.Router();
var path = require('path');
const template = require('../lib/template');
const auth = require('../lib/auth');

var mysql = require('mysql');

var db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // 집 : root, 회사 : ybh
    password: '1234',
    database: 'node_test',
    charset: 'utf8mb4',
});

// 어? 이걸 먼저 실행 시켜서 된다? 이거 방식이 너무 불명확 한데? 순서를 맞춰야 하잖아, 물론 그걸 개선한게 나와있긴 하겠지만
router.get('/create', (req, res) => {
    var title = '- 생성 화면 -';
    var data = template.create();
    var list = template.list(req.list);
    var html = template.html(title, list, data, '', auth.loginStatusUI(req, res));
    res.send(html);
});

router.post('/create-process', (req, res) => {
    if (!auth.authIsOwner(req, res)) {
        res.redirect('/');
        return false;
    }

    var post = req.body;
    console.log(post);

    var title = post.title;
    var description = post.description;
    var query = db.query(
        `
        INSERT INTO topics (
            title
            , description
            , reg_id
        ) VALUES (
            ?, ?, ?
        )`,
        [title, description, 'test'],
        (err, result) => {
            console.log(query.sql);
            console.log('result => ', result);
            if (err) {
                console.log('insert err');
                throw err;
            }
            res.redirect(`/topic/${result.insertId}`);
        },
    );

    // var body = '';
    // // 일단 얘가 호출 되도록 약속 되어있고
    // req.on('data', (data) => {
    //     body += data;
    // });
    // // 더이상 할게 없으면? 얘가 호출 되도록 약속 되어 있음
    // req.on('end', () => {
    //     var post = qs.parse(body);
    //     console.log(post);

    //     var title = post.title;
    //     var description = post.description;
    //     var query = db.query(
    //         `
    //             INSERT INTO topics (
    //                 title
    //                 , description
    //                 , reg_id
    //             ) VALUES (
    //                 ?, ?, ?
    //             )`,
    //         [title, description, 'test'],
    //         (err, result) => {
    //             console.log('result => ', result);

    //             if (err) {
    //                 console.log('insert err');
    //                 throw err;
    //             }
    //             console.log(query.sql);
    //             res.redirect(`/id/${result.insertId}`);
    //         },
    //     );
    // });
});

router.get('/update/:id', (req, res) => {
    if (!auth.authIsOwner(req, res)) {
        res.redirect('/');
        return false;
    }

    db.query(`SELECT * FROM topics WHERE id=?`, [req.params.id], (err2, topic) => {
        console.log('req.params.id => ', req.params.id);
        console.log('topic => ', topic);

        if (err2) {
            console.log('select * where err');
            throw err2;
        }

        var title = topic[0].title;
        var description = topic[0].description;

        var data = template.update(title, description, req.params.id);
        var list = template.list(req.list);
        var control = `
            <a href="/topic/create">create</a>
            <a href="/topic/update/${req.params.id}">update</a>
            `;
        var html = template.html(title, list, data, control, auth.loginStatusUI(req, res));
        res.send(html);
    });
});

router.post(`/update-process`, (req, res) => {
    if (!auth.authIsOwner(req, res)) {
        res.redirect('/');
        return false;
    }
    var post = req.body;
    var query = db.query(
        `
                UPDATE  topics
                SET     title = ?
                        , description = ?
                WHERE   id = ?
                `,
        [post.title, post.description, post.id],
        (err, result) => {
            console.log(query.sql);
            res.redirect(`/topic/${post.id}`);
        },
    );
});

router.post(`/delete-process`, (req, res) => {
    if (!auth.authIsOwner(req, res)) {
        res.redirect('/');
        return false;
    }
    var post = req.body;
    db.query(`DELETE FROM topics WHERE id = ?`, [post.id], (err, result) => {
        res.redirect(`/`);
    });
});

router.get('/:id', (req, res) => {
    // 얘네도 결국 미들웨어인셈..
    var filteredId = path.parse(req.params.id);
    console.log('filteredId => ', filteredId);

    var query = db.query(`SELECT * FROM topics WHERE id=?`, [req.params.id], (err2, topic) => {
        console.log(query.sql);

        if (err2) {
            console.log('SELECT WHERE err');
            throw err2;
        }

        var title = topic[0].title;
        var data = topic[0].description;
        var list = template.list(req.list);
        var control = `
                    <a href="/topic/create">create</a>
                    <a href="/topic/update/${req.params.id}">update</a>
                    <form action="/topic/delete-process" method="post">
                        <input type="hidden" name="id" value="${req.params.id}">
                        <input type="submit" value="delete">
                    </form>
                `;
        var html = template.html(title, list, data, control, auth.loginStatusUI(req, res));
        res.send(html);
    });
});

module.exports = router;
