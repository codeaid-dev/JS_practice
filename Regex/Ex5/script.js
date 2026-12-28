const email = document.querySelector('#email');
const btn = document.querySelector('#btn');
const result = document.querySelector('#result');

btn.addEventListener('click', ()=>{
  const str = email.value;
  const reg = /^[\w.-]+@[\w.-]+\.[a-z]{2,}$/i;
  const r = reg.test(str);
  result.textContent =
    r === false ? 'メールアドレスではありません'
              : 'メールアドレスです';
});
