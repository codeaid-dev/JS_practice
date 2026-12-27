const values = [
  "123apple",
  "banana456",
  "789orange",
  "grape123",
  "456melon"
];

const result = values.filter(value => /^\d+/.test(value));
console.log(result);
