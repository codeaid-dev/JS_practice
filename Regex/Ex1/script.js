const source = 'Hello, World!';
// const source = '';
const result = /.+/.test(source);
console.log(result);

const reg = new RegExp('.+');
const result2 = reg.test(source);
console.log(result2);
