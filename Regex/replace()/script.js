const regex = /\bis\b/;
const regex2 = /\bis\b/g;
const str = "This is most famous language. It is JavaScript!";
console.log(str.replace(regex, 'was'));
console.log(str.replace(regex2, 'was'));
