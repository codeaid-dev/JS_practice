const regex = ' is ';
const regex2 = /\bis\b/;
const str = "This is most famous language. It is JavaScript!";
console.log(str.replaceAll(regex, ' was '));
console.log(str.replaceAll(regex2, 'was'));
