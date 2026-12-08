document.addEventListener('DOMContentLoaded', function () {
  const first = document.getElementById('typingLine1');
  const second = document.getElementById('typingLine2');
  const section = document.querySelector('.black-intro');
  const profile = document.querySelector('.intro-profile');
  const slogan = document.querySelector('.hero-slogan');

  if (!first || !second || !section || !profile || !slogan) return;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const line1 = '청소년의 목소리가 닿을 때까지,';
  const line2 = '저는 노력합니다.';
  const speed = 75;

  first.textContent = '';
  second.textContent = '';
  profile.hidden = true;
  section.classList.add('typing-only');
  section.classList.remove('typing-done', 'slogan-fading');

  function typeText(target, text, done) {
    let i = 0;
    const caret = document.createElement('span');
    caret.className = 'typewriter-caret';
    caret.textContent = '|';
    target.appendChild(caret);

    function tick() {
      if (i < text.length) {
        caret.insertAdjacentText('beforebegin', text.charAt(i));
        i++;
        window.setTimeout(tick, speed);
      } else {
        caret.remove();
        if (done) done();
      }
    }
    tick();
  }

  window.setTimeout(function () {
    typeText(first, line1, function () {
      window.setTimeout(function () {
        typeText(second, line2, function () {
          window.setTimeout(function () {
            section.classList.add('slogan-fading');
            window.setTimeout(function () {
              slogan.innerHTML = '<span class="greeting-light">안녕하세요,</span> 이승준입니다!';
              profile.hidden = false;
              section.classList.remove('typing-only', 'slogan-fading');
              section.classList.add('typing-done');
              window.scrollTo(0, 0);
            }, 900);
          }, 700);
        });
      }, 300);
    });
  }, 350);
});
