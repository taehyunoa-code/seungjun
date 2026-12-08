document.addEventListener('DOMContentLoaded', function () {
  const first = document.getElementById('typingLine1');
  const second = document.getElementById('typingLine2');
  const section = document.querySelector('.black-intro');
  const profile = document.querySelector('.intro-profile');
  const copy = document.querySelector('.intro-copy');

  if (!first || !second || !section || !profile || !copy) return;

  const text1 = '청소년의 목소리가 닿을 때까지,';
  const text2 = '저는 노력합니다.';
  const typingDelay = 75;
  const startDelay = 350;
  const finishDelay = 250;
  const unlockDelay = 1250;

  // Lock scrolling before the first character appears, preserving the page position.
  const savedScrollY = window.scrollY || window.pageYOffset || 0;
  document.documentElement.classList.add('typing-active');
  document.body.classList.add('typing-active');
  document.body.style.setProperty('--typing-scroll-top', '-' + savedScrollY + 'px');

  first.textContent = '';
  second.textContent = '';
  profile.hidden = true;
  section.classList.add('typing-only');
  section.classList.remove('typing-done');

  const cursor = document.createElement('span');
  cursor.className = 'typewriter-caret';
  cursor.textContent = '|';
  first.appendChild(cursor);

  let index = 0;

  function typeFirstLine() {
    if (index < text1.length) {
      cursor.insertAdjacentText('beforebegin', text1.charAt(index));
      index++;
      window.setTimeout(typeFirstLine, typingDelay);
      return;
    }

    second.appendChild(cursor);
    index = 0;
    window.setTimeout(typeSecondLine, 300);
  }

  function typeSecondLine() {
    if (index < text2.length) {
      cursor.insertAdjacentText('beforebegin', text2.charAt(index));
      index++;
      window.setTimeout(typeSecondLine, typingDelay);
      return;
    }

    cursor.remove();
    window.setTimeout(function () {
      profile.hidden = false;
      section.classList.remove('typing-only');
      section.classList.add('typing-done');

      // Release the lock after the slogan/profile transition begins.
      window.setTimeout(function () {
        document.body.classList.remove('typing-active');
        document.documentElement.classList.remove('typing-active');
        document.body.style.removeProperty('--typing-scroll-top');
        window.scrollTo(0, savedScrollY);
      }, unlockDelay);
    }, finishDelay);
  }

  window.setTimeout(typeFirstLine, startDelay);
});