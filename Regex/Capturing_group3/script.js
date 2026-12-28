// const reg = /(cat|dog)/;
const reg = /(?:cat|dog)/;
console.log("cat".match(reg));
console.log("dog".match(reg));
console.log("bulldog".match(reg));
console.log("black cat".match(reg));
