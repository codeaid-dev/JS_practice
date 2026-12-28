const str = "2027-10-25,2027-11-15,2017-12-31";
const reg = /(\d{4})-(\d{2})-(\d{2})/g;
const result = str.match(reg);
console.log(result);
console.log(str.replace(reg,'$1年$2月$3日'));
