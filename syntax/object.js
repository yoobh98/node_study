var o = {
    v1: 'v1',
    v2: 'v2',
    f1: function () {
        console.log(this.v1);
    },
    f2: () => {
        console.log('함수를 넣어버린');
    },
};

o.f1();
o.f2();
