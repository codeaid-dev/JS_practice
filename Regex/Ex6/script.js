const str = "2026-01-15, 2026-03-20, 2026-12-25";

const result = str.replace(
  /(\d{4})-(\d{2})-(\d{2})/g,
  "$1年$2月$3日"
);
console.log(result);
