// 흠.. 근데 왜 굳이 이렇게? 함수들을 분류 한다고 쳐도, 보통은 특정 파일에 몰아두지 않나?
module.exports = {
    html: function (title, list, data, control, loginStatusUI = `<a href="/auth/login">login</a>`) {
        return `
        <!doctype html>     
        <html>
        <head>
        <title>WEB - ${title}</title>
        <meta charset="utf-8">
        </head>
        <body>
            ${loginStatusUI}
            <h1><a href="/">WEB2</a></h1>
            ${list}
            ${control}
            <h2>${title}</h2>
            <p>${data}</p>
            <p><img src="/images/hello.jpg" style="width:500px; height:500px;"></p>
        </body>
        </html>
    `;
    },
    list: function (data) {
        var list = '<ul>';
        for (i = 0; i < data.length; i++) {
            list += `<li><a href="/topic/${data[i].id}">${data[i].title}</a></li>`;
        }
        list += '</ul>';
        return list;
    },
    create: function () {
        return `
        <form action="/topic/create-process" method="post">
            <p>
                제목 :
                <input type="text" name="title" placeholder='입력'/>
            </p>
            <p>
                본문 :
                <textarea name="description" placeholder='입력'></textarea>
            </p>
            <p>
                <input type="submit" />
            </p>
        </form>
    `;
    },
    update: function (title, description, id) {
        return `
        <form action="/topic/update-process" method="post">
            <p>
                제목 :
                <input type="text" name="title" placeholder='입력' value="${title || ''}"/>
                <input type="hidden" name="id" value="${id || ''}"/>
            </p>
            <p>
                본문 :
                <textarea name="description" placeholder='입력'>${description || ''}</textarea>
            </p>
            <p>
                <input type="submit" />
            </p>
        </form>
    `;
    },
    login: function () {
        return `
        <form action="/auth/login-process" method="post">
            <p>
                <input type="text" name="email" placeholder="email"/>
            </p>
            <p>
                <input type="text" name="password" placeholder="pwd"/>
            </p>
            <p>
                <input type="submit" value="login" />
            </p>
        </form>
    `;
    },
};
