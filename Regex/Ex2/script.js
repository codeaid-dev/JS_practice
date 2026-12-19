const moji = document.querySelector('#moji');
const btn = document.querySelector('#btn');
const result = document.querySelector('#result');

btn.addEventListener('click', ()=>{
  const str = moji.value;
  // const str = moji.value.normalize("NFKC"); // 全角英字も標準的な文字に変換
  const m = str.match(/[aeiou]/gi);
  const count = m === null ? 0 : m.length;
  result.textContent = `母音の数は${count}個`;
});
