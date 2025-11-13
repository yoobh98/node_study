module.exports = {
    authIsOwner: function (req, res) {
        return req.session.is_logined ? true : false;
    },
    loginStatusUI: function (req, res) {
        return this.authIsOwner(req, res) ? `${req.session.nickname} | <a href="/auth/logout">logout</a>` : `<a href="/auth/login">login</a>`;
    },
};
