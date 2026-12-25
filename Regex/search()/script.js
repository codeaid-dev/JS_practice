const regex = /[^\w\s'.]/;
// const regex = "[^\\w\\s'.]";
const str = "It's No.1 language. JavaScript is so good!";
console.log(str.search(regex));
console.log(str[str.search(regex)]);
