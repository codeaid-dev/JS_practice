const values = [
  "12345",
  "abc",
  "67890",
  "12abc",
  "987"
];

const result = values.map(value => /^\d+$/.test(value));
console.log(result);
