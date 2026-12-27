const values = [
  "abc",
  "12345",
  "hello",
  "67890",
  "javascript"
];

const result = values.find(value => /^\d{5}$/.test(value));
console.log(result);
