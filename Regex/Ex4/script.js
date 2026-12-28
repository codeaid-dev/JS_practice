const words = [
  "apple",
  "Banana",
  "Apricot",
  "orange",
  "avocado",
  "Grape"
];

const result = words.filter(word => /^a/i.test(word));
console.log(result);
