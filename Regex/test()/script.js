const reg = /ho+/;
const gReg = /ho+/g;
const str = 'hug hoooge, hogehoge';
console.log(reg.test(str)); // true
console.log(gReg.lastIndex); // 0
console.log(gReg.test(str)); // true
console.log(gReg.lastIndex); // 8
console.log(gReg.test(str)); // true
console.log(gReg.lastIndex); // 14
console.log(gReg.test(str)); // true
console.log(gReg.lastIndex); // 18
console.log(gReg.test(str)); // false
console.log(gReg.lastIndex); // 0
