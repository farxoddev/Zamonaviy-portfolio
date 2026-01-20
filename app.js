// Typing effect
const phrases = ["Salom, men Elyorbek","Front-End Dasturchi","Interaktiv Designer"];
let tIndex=0, charIndex=0;
const typed = document.getElementById("typed");
function typeLoop(){
  if(charIndex<phrases[tIndex].length){
    typed.textContent += phrases[tIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeLoop,120);
  }else{ setTimeout(eraseLoop,1200);}
}
function eraseLoop(){
  if(charIndex>0){
    typed.textContent = phrases[tIndex].substring(0,charIndex-1);
    charIndex--;
    setTimeout(eraseLoop,50);
  }else{
    tIndex=(tIndex+1)%phrases.length;
    setTimeout(typeLoop,500);
  }
}
typeLoop();

// Skills circular progress
const skillCards=document.querySelectorAll('.skill-card');
skillCards.forEach(card=>{
  const skill = card.getAttribute('data-skill');
  const percent = card.getAttribute('data-percent');
  const circle = document.createElement('div');
  circle.classList.add('circle');
  circle.innerHTML = `<svg><circle cx="70" cy="70" r="60"></circle><circle cx="70" cy="70" r="60"></circle></svg><div class="number">0%</div><p>${skill}</p>`;
  card.appendChild(circle);

  const number = circle.querySelector('.number');
  let current=0;
  const interval=setInterval(()=>{
    if(current>=percent){ clearInterval(interval); number.textContent=percent+'%'; }
    else{ current++; number.textContent=current+'%'; }
  },20);
});

// Modal
function openModal(title,desc){
  document.getElementById("modal").style.display="flex";
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-desc").textContent = desc;
}
function closeModal(){ document.getElementById("modal").style.display="none"; }
const skills = document.querySelectorAll(".progress");

window.addEventListener("scroll", () => {
  const section = document.getElementById("skills");
  const top = section.getBoundingClientRect().top;

  if (top < window.innerHeight - 150) {
    skills.forEach(bar => {
      bar.style.animationPlayState = "running";
    });
  }
});
