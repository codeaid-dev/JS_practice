const reg = /ho+/g;
const str = 'hug hoooge, hogehoge';
// let array = reg.exec(str);
// console.log(array);

let array;
while ((array = reg.exec(str)) !== null) {
  console.log(array, reg.lastIndex);
}
