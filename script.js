(function(){
function start(){
 const line1=document.getElementById('typingLine1'),line2=document.getElementById('typingLine2');
 const intro=document.querySelector('.black-intro'),profile=document.querySelector('.intro-profile'),copy=document.querySelector('.intro-copy');
 if(!line1||!line2||!intro||!copy)return;
 if(window.__introAnimationRun)return;window.__introAnimationRun=true;
 const a='청소년의 목소리가 닿을 때까지,',b='저는 노력합니다.';
 intro.classList.add('typing-only');intro.classList.remove('typing-done');
 if(profile){profile.hidden=true;profile.style.display='none';}
 let n=0,m=0;line1.textContent='';line2.textContent='';
 const cursor=document.createElement('span');cursor.className='typewriter-caret';cursor.textContent='|';line1.appendChild(cursor);
 function typeFirst(){if(n<a.length){cursor.before(document.createTextNode(a.charAt(n++)));setTimeout(typeFirst,95);}else{line2.appendChild(cursor);setTimeout(typeSecond,350);}}
 function typeSecond(){if(m<b.length){cursor.before(document.createTextNode(b.charAt(m++)));setTimeout(typeSecond,95);}else{cursor.remove();setTimeout(showProfile,250);}}
 function showProfile(){intro.classList.remove('typing-only');intro.classList.add('typing-done');if(profile){profile.hidden=false;profile.style.removeProperty('display');profile.style.visibility='visible';profile.style.opacity='1';profile.style.transform='translateY(0)';}copy.style.transform='scale(.88)';}
 setTimeout(typeFirst,500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();