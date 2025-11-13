var testFolder = './data';
var fs = require('node:fs');

fs.readdir(testFolder, (error, filelist) => {
    console.log(testFolder);
    console.log(filelist);
})


