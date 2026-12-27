const values = [
  "JavaScript123",
  "Python456",
  "HTML789"
];

const result = values.every(value => /^[a-z0-9]+$/i.test(value));
console.log(result);
