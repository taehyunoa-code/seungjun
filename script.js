document.addEventListener('DOMContentLoaded', function () {
  const first = document.getElementById('typingLine1');
  const second = document.getElementById('typingLine2');
  const section = document.querySelector('.black-intro');
  const profile = document.querySelector('.intro-profile');
  const copy = document.querySelector('.intro-copy');
  const slogan = document.querySelector('.hero-slogan');

  if (!first || !second || !section || !profile || !copy || !slogan) return;

  const text1 = '청소년의 목소리가 닿을 때까지,';
  const text2 = '저는 노력합니다.';
  const typingDelay = 75;
  const startDelay = 350;
  const pauseAfterTyping = 700;
  const fadeDuration = 900;
  const unlockDelay = 1250;

  // Start the intro from the top every time the page is loaded or refreshed.\n  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';\n  window.scrollTo(0, 0);\n  const savedScrollY = 0;
  document.documentElement.classList.add('typing-active');
  document.body.classList.add('typing-active');
  document.body.style.setProperty('--typing-scroll-top', '-' + savedScrollY + 'px');

  first.textContent = '';
  second.textContent = '';
  profile.hidden = true;
  section.classList.add('typing-only');
  section.classList.remove('typing-done', 'slogan-fading');

  const cursor = document.createElement('span');
  cursor.className = 'typewriter-caret';
  cursor.textContent = '|';
  first.appendChild(cursor);
  let index = 0;

  function typeFirstLine() {
    if (index < text1.length) {
      cursor.insertAdjacentText('beforebegin', text1.charAt(index++));
      window.setTimeout(typeFirstLine, typingDelay);
      return;
    }
    second.appendChild(cursor);
    index = 0;
    window.setTimeout(typeSecondLine, 300);
  }

  function typeSecondLine() {
    if (index < text2.length) {
      cursor.insertAdjacentText('beforebegin', text2.charAt(index++));
      window.setTimeout(typeSecondLine, typingDelay);
      return;
    }
    cursor.remove();

    // Let the completed slogan sit briefly, then fade it out before the greeting appears.
    window.setTimeout(function () {
      section.classList.add('slogan-fading');
      window.setTimeout(function () {
        slogan.innerHTML = '<span class="greeting-light">안녕하세요,</span> 이승준입니다!';
        profile.hidden = false;
        section.classList.remove('typing-only', 'slogan-fading');
        section.classList.add('typing-done');

        window.setTimeout(function () {
          document.body.classList.remove('typing-active');
          document.documentElement.classList.remove('typing-active');
          document.body.style.removeProperty('--typing-scroll-top');
          window.scrollTo(0, 0);
        }, unlockDelay);
      }, fadeDuration);
    }, pauseAfterTyping);
  }

  window.setTimeout(typeFirstLine, startDelay);
});