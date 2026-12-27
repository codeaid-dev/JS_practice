const files = [
  "index.html",
  "style.css",
  "main.js",
  "image.png"
];

const result = files.some(file => /\.(js|css)$/i.test(file));
console.log(result);
