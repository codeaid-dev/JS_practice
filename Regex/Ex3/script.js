const tag = document.querySelector('#tag');
const btn = document.querySelector('#btn');
const result = document.querySelector('#result');

btn.addEventListener('click', ()=>{
  const str = tag.value;
  const m = str.match(/<[^<>]+>/gi);
  result.textContent = m === null ? 'ありません' : m;
});
