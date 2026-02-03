//console.log("Hello")
// console.log("Hello")
// console.log("Hello")
// console.log("Hello")
// console.log("Hello")
// setTimeout(()=> {
//     function vr(){
//         for(let i=0; i< 500000; i++)
//         {}

//     }
//     vr();

// },0)

// console.log("Hello");

const fs = require('fs');

fs. writeFile('example.txt','Hello, World', function(e){
    if(e) console.log("error");
    ;
    console.log('file created and data written');
});

fs.appendFile('example.txt','Hello, World', function(e){
    if(e) console.log("error");
    ;
    console.log('data appended');
});

fs. copyFile('example.txt',"example_copy.txt", function(e){
    if(e) console.log("error");
    ;
    console.log('file created and data written, file copied');
});

fs.rename('example.txt', "example_rename.txt",function(e){
    if(e) console.log("error")
    console.log('file created and data written, file renamed');
});

fs.unlink('example_rename.txt',function(e){
    if(e) console.log("error")
    console.log('file created and data written, file unlinked');

});