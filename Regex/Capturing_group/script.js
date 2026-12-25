const str = "2027-10-25";
const reg = /(\d{4})-(\d{2})-(\d{2})/;
// const reg = /(?:\d{4})-(?:\d{2})-(?:\d{2})/;
const result = str.match(reg);
console.log(result);
