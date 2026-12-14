document.addEventListener('DOMContentLoaded', function () {
  // Reveal homepage content as it enters the viewport (desktop and mobile).
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  const first = document.getElementById('typingLine1');
  const second = document.getElementById('typingLine2');
  const section = document.querySelector('.black-intro');
  const profile = document.querySelector('.intro-profile');
  const slogan = document.querySelector('.hero-slogan');
  const nav = document.getElementById('siteNav');

  // Lock scrolling only while the opening typewriter sequence is running.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  if (!first || !second || !section || !profile || !slogan) return;

  const line1 = '청소년의 목소리가 닿을 때까지,';
  const line2 = '저는 노력합니다.';
  const speed = 75;

  document.documentElement.classList.add('typing-active');
  document.body.classList.add('typing-active');
  const preventIntroScroll = function (event) { event.preventDefault(); };
  document.addEventListener('touchmove', preventIntroScroll, { passive: false });
  first.textContent = '';
  second.textContent = '';
  profile.hidden = true;
  section.classList.add('typing-only');
  section.classList.remove('typing-done', 'slogan-fading');

  function typeText(target, text, callback) {
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-caret';
    cursor.textContent = '|';
    target.appendChild(cursor);
    function step() {
      if (i >= text.length) {
        cursor.remove();
        if (callback) callback();
        return;
      }
      cursor.insertAdjacentText('beforebegin', text[i]);
      i += 1;
      setTimeout(step, speed);
    }
    step();
  }

  setTimeout(function () {
    typeText(first, line1, function () {
      setTimeout(function () {
        typeText(second, line2, function () {
          setTimeout(function () {
            section.classList.add('slogan-fading');
            setTimeout(function () {
              slogan.innerHTML = '<span class="greeting-light">안녕하세요,</span> 이승준입니다!';
              profile.hidden = false;
              if (nav) nav.classList.add('nav-visible');
              section.classList.remove('typing-only', 'slogan-fading');
              section.classList.add('typing-done');
              document.documentElement.classList.remove('typing-active');
              document.body.classList.remove('typing-active');
              document.removeEventListener('touchmove', preventIntroScroll);
            }, 900);
          }, 700);
        });
      }, 300);
    });
  }, 350);
});
