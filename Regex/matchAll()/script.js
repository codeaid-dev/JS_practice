// const regex = /test\d?/g;
const regex = 'test\\d?';
const str = "test1test2";
const arr = [...str.matchAll(regex)];
console.log(arr);
