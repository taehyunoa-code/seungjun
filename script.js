document.addEventListener('DOMContentLoaded', () => {
  const line1 = document.getElementById('typingLine1');
  const line2 = document.getElementById('typingLine2');
  const intro = document.querySelector('.black-intro');
  const profile = document.querySelector('.intro-profile');
  const copy = document.querySelector('.intro-copy');
  if (!line1 || !line2 || !intro || !profile || !copy) return;
  const firstText = '청소년의 목소리가 닿을 때까지,';
  const secondText = '저는 노력합니다.';
  line1.textContent = ''; line2.textContent = ''; profile.hidden = true;
  intro.classList.add('typing-only'); intro.classList.remove('typing-done');
  const cursor = document.createElement('span'); cursor.className = 'typewriter-caret'; cursor.textContent = '|'; line1.appendChild(cursor);
  let index = 0;
  function typeLineOne(){ if(index<firstText.length){cursor.insertAdjacentText('beforebegin',firstText[index++]);setTimeout(typeLineOne,110);}else{line2.appendChild(cursor);index=0;setTimeout(typeLineTwo,450);} }
  function typeLineTwo(){ if(index<secondText.length){cursor.insertAdjacentText('beforebegin',secondText[index++]);setTimeout(typeLineTwo,110);}else{cursor.remove();setTimeout(()=>{profile.hidden=false;intro.classList.remove('typing-only');intro.classList.add('typing-done');copy.style.transform='scale(.78)';},350);} }
  setTimeout(typeLineOne,700);
});