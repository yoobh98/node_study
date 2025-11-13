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

// 쿠키는 따로 작성하진 않았지만
// 확실히 쿠키도 다양한 옵션도, 다양하게 사용하는법도 많네
// 요점은, 이처럼 뭐든 간에, 다양한 접근 방식, 구현 방식이 많다는거.

// 음.. 근데 결국 쌩 기초는 전부 똑같다?
// 예를 들어 변수, 제어문 등 이런 쌩 기초는 거의 동일, js 에서 더 심화된 과정이 필요한 셈?
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // 집 : root, 회사 : ybh
    password: '1234',
    database: 'node_test',
    charset: 'utf8mb4',
});

// npm i nsp -g -> nsp check -> package.json에 dependencies 들 체크 해주는 기능 가능
// -> 는? 현재 중단되어서 아래 처럼 그냥 사용 가능 -> 결국, '알려진' 보안 문제에 대해서는 간단하게 진단 가능하다는거?
//     npm audit                  # 취약점 진단
// npm audit fix              # 가능한 범위 자동 수정
// npm audit --production     # 프로덕션 의존성만

app.use(helmet()); // 일단 걍 키는게 좋음

app.use(express.static('public')); // public  안에서 static, 즉 정적 파일을 찾겠다.

// 아래 항목들은 써드 파티 미들웨어 -> 남이 만든 미들웨어 라는 뜻
// bodyParser.urlencoded() 여기가 미들웨어가 들어가는 부분
// main.js 가 실행될때마다 아래 코드에 따라 만들어진 미들웨어가 실행된다, -> 사용자가 전송한 Post 데이터를 내부적으로 분석 되어서(기존 사용하던 body + data 등 방식처럼) 콜백을 호출. body 를 생성해서 돌려줌.
app.use(bodyParser.urlencoded());

// compression() 이 미들웨어를 리턴하고, 미들웨어가 app.use를 통해 '장착' 된다.
app.use(compression()); // 네트워크상에서 불러올 파일 압축시켜서 용량 덜어주는애
app.use(
    session({
        secret: 'keyboard cat', // 시크릿 키고
        resave: false, // 세션 저장소의 값을 저장하지 않음
        saveUninitialized: true, // 세션이 필요하기전까진 세션을 구동시키지 않는다
        store: new FileStore(),
    }),
);
// ㅇㅎ 공통코드 만들어주는 느낌이네, 근데 비동기 처리 해줘야겠네
// 근데 use에서 get으로 바꾸면? get 방식으로 들어오는 * 모든것에 대해서만 처리해줌, 뭐랄까 부가적인 기능이 있는 공통함수랄까
app.get(/.*/, function (req, res, next) {
    // 이름은 못짓나
    // 조건부로 next 실행 시킬수도 있고 -> 그니까 결국, 조건 따라서 특정 함수 호출 하는거지?, 근데 그럼 특정 함수 이름을 직접적으로 호출 하는게 더 명확하고 좋지 않나?
    db.query('SELECT * FROM topics', (err, topics) => {
        if (err) {
            next(err); // err를 인자로 주면 아래 에러 미들웨어 호출 되도록 약속 되어 있음.
        } else {
            req.list = topics;
            next();
        }
    });
});

// main.js 가 깔끔하게 정리되어 있어야함
app.use('/', indexRouter);
app.use('/topic', topicRouter);
app.use('/auth', authRouter);

// routing 하는거임
app.get('/test', (req, res) => {
    res.send('res Send');
});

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

// // nodeJs는 비동기가 기본이네?
// // 그래서 오히려 동기로 사용하려면 뒤에 'Sync' 를 붙여서 사용
// const port = 3001;
// var http = require('http');
// var fs = require('node:fs');
// var url = require('url');
// var qs = require('querystring');
// var template = require('./lib/template.js');
// var path = require('path');
// var sanitizeHtml = require('sanitize-html');
// var mysql = require('mysql');

// var db = mysql.createConnection({
//     host: 'localhost',
//     user: 'ybh',
//     password: '1234',
//     database: 'node_test',
// });

// // 들어올때마다 Node에 Callback을 전달해줌
// // app 구동 형식을 변경하면 되긴 하는데, 일단은 watch를 안쓰는걸로
// var app = http.createServer((request, response) => {
//     var _url = request.url;
//     var queryData = url.parse(_url, true).query;
//     var pathname = url.parse(_url, true).pathname;
//     console.log('pathname => ', pathname);

//     // 현재 '/' 경로뿐
//     if (pathname === '/') {
//         // 파람값이 없다면
//         if (queryData.id === undefined) {
//             var query = db.query('SELECT * FROM topics', (err, topics) => {
//                 var title = 'Welcome';
//                 var data = 'Hello, Node.js';
//                 var list = template.list(topics);
//                 var control = `
//                     <a href="/create">create</a>
//                 `;

//                 query._results.forEach((e) => {
//                     e.forEach((v) => {
//                         console.log(v.id);
//                     });
//                 });

//                 var html = template.html(title, list, data, control);
//                 response.writeHead(200);
//                 response.end(html);
//             });
//         } else {
//             db.query(`SELECT * FROM topics`, function (err, topics) {
//                 // 또는 db.escape() 로 방지 가능
//                 // 그리고 db 세팅시 multipleStatements는 이유를 아는거 아니면 웬만하면 키지 마라.
//                 db.query(`SELECT * FROM topics WHERE id=?`, [queryData.id], (err2, topic) => {
//                     console.log(queryData.id);
//                     console.log(topic);

//                     var title = topic[0].title;
//                     var data = topic[0].description;
//                     var list = template.list(topics);
//                     var control = `
//                         <a href="/create">create</a>
//                         <a href="/update?id=${queryData.id}">update</a>
//                         <form action="delete-process" method="post">
//                             <input type="hidden" name="id" value="${queryData.id}">
//                             <input type="submit" value="delete">
//                         </form>
//                     `;
//                     var html = template.html(title, list, data, control);
//                     response.writeHead(200);
//                     response.end(html);
//                 });
//             });
//         }
//     } else if (pathname === '/create') {
//     } else if (pathname === '/create-process') {
//     } else if (pathname === '/update') {
//     } else if (pathname === '/update-process') {
//     } else if (pathname === '/delete-process') {
//     } else {
//         response.writeHead(404);
//         response.end('Not found');
//     }

//     // response.end(fs.readFileSync(__dirname + _url));
// });

// // /**
// //  * HTML 템플릿을 만들어 반환해준다.
// //  * @param {*} title String
// //  * @param {*} list String
// //  * @param {*} data String
// //  * @returns String
// //  */
// // function createTemplate(title, list, data, control) {
// //     var template = `
// //         <!doctype html>
// //         <html>
// //         <head>
// //         <title>WEB1 - ${title}</title>
// //         <meta charset="utf-8">
// //         </head>
// //         <body>
// //         <h1><a href="/">WEB</a></h1>
// //         ${list}
// //         ${control}
// //         <h2>${title}</h2>
// //         <p>${data}</p>
// //         </body>
// //         </html>
// //     `;
// //     return template;
// // }

// // /**
// //  * 읽어들인 파일 리스트를 생성해 반환해준다.
// //  * @param {*} fileList List
// //  * @returns String
// //  */
// // function createList(fileList) {
// //     var list = '<ul>';
// //     for (i = 0; i < fileList.length; i++) {
// //         list += `<li><a href="/?id=${fileList[i]}">${fileList[i]}</a></li>`;
// //     }
// //     list += '</ul>';
// //     return list;
// // }

// // /**
// //  * form 형식의 HTML 템플릿을 반환해준다.
// //  * @returns String
// //  */
// // function createForm(title, description) {
// //     var formTemplate = `
// //         <form action="/update-process" method="post">
// //             <p>
// //                 제목 :
// //                 <input type="text" name="title" placeholder='입력' value="${title || ''}"/>
// //                 <input type="hidden" name="id" value="${title || ''}"/>
// //             </p>
// //             <p>
// //                 본문 :
// //                 <textarea name="description" placeholder='입력'>${description || ''}</textarea>
// //             </p>
// //             <p>
// //                 <input type="submit" />
// //             </p>
// //         </form>
// //     `;
// //     return formTemplate;
// // }

// app.listen(port);
// console.log(`----------> app.listen on ${port}`);
