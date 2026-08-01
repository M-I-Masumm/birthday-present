const heart = document.getElementById("heart");
const gift = document.getElementById("gift");
const again = document.getElementById("again");

heart.onclick = () => {

heart.style.transform="rotate(-45deg) scale(2)";
heart.style.transition="1s";

setTimeout(()=>{

heart.style.display="none";
gift.classList.remove("hidden");

createConfetti();

},1000);

};

again.onclick=()=>{

location.reload();

};

function createConfetti(){

for(let i=0;i<180;i++){

const div=document.createElement("div");

div.style.position="fixed";
div.style.width="8px";
div.style.height="8px";

div.style.left=Math.random()*100+"vw";
div.style.top="-20px";

div.style.background=
`hsl(${Math.random()*360},100%,50%)`;

div.style.borderRadius="50%";

div.style.pointerEvents="none";

document.body.appendChild(div);

let y=-20;

const speed=Math.random()*5+3;

const fall=setInterval(()=>{

y+=speed;

div.style.top=y+"px";

div.style.transform=
`translateX(${Math.sin(y/20)*40}px)`;

if(y>window.innerHeight){

clearInterval(fall);

div.remove();

}

},20);

}

}