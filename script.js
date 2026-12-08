document.addEventListener('DOMContentLoaded', function () {
  const first = document.getElementById('typingLine1');
  const second = document.getElementById('typingLine2');
  const section = document.querySelector('.black-intro');
  const profile = document.querySelector('.intro-profile');
  const copy = document.querySelector('.intro-copy');
  if (!first || !second || !section || !profile || !copy) return;
  const text1 = '청소년의 목소리가 닿을 때까지,';
  const text2 = '저는 노력합니다.';
  first.textContent = '';
  second.textContent = '';
  profile.hidden = true;
  section.classList.add('typing-only');
  section.classList.remove('typing-done');
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-caret';
  cursor.textContent = '|';
  first.appendChild(cursor);
  let i = 0;
  function lineOne() {
    if (i < text1.length) { cursor.insertAdjacentText('beforebegin', text1.charAt(i)); i++; window.setTimeout(lineOne, 85); }
    else { second.appendChild(cursor); i = 0; window.setTimeout(lineTwo, 350); }
  }
  function lineTwo() {
    if (i < text2.length) { cursor.insertAdjacentText('beforebegin', text2.charAt(i)); i++; window.setTimeout(lineTwo, 85); }
    else { cursor.remove(); window.setTimeout(function(){ profile.hidden = false; section.classList.remove('typing-only'); section.classList.add('typing-done'); copy.style.transform = 'scale(.78)'; }, 300); }
  }
  window.setTimeout(lineOne, 500);
});