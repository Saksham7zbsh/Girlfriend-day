/* ==========================================
   HAPPY GIRLFRIEND DAY ❤️
   PART 3A-a
========================================== */

const loader = document.getElementById("loader");
const progress = document.getElementById("progress");
const percentage = document.getElementById("percentage");

const passwordPage = document.getElementById("passwordPage");
const website = document.getElementById("website");

const passwordInput = document.getElementById("password");
const unlockBtn = document.getElementById("unlockBtn");
const error = document.getElementById("error");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const typingLetter = document.getElementById("typingLetter");

const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

const finalButton = document.getElementById("finalButton");
const endingScreen = document.getElementById("endingScreen");
const restartJourney = document.getElementById("restartJourney");

/* ==========================================
   LOADER
========================================== */

let loading = 0;

const loaderInterval = setInterval(() => {

loading++;

progress.style.width = loading + "%";

percentage.textContent = loading + "%";

if(loading >= 100){

clearInterval(loaderInterval);

setTimeout(() => {

loader.style.opacity = "0";

setTimeout(() => {

loader.style.display = "none";

},800);

},500);

}

},30);

/* ==========================================
   PASSWORD
========================================== */

const PASSWORD = "260225";

unlockBtn.addEventListener("click", () => {

if(passwordInput.value === PASSWORD){

passwordPage.style.display = "none";

website.style.display = "block";

window.scrollTo({
top:0,
behavior:"smooth"
});

if(bgMusic){

bgMusic.volume = 0.4;

bgMusic.play().catch(()=>{});

}

}else{

error.innerHTML = "❌ Wrong Password";

passwordInput.value = "";

}

});

/* ==========================================
   MUSIC BUTTON
========================================== */

if(musicBtn){

musicBtn.addEventListener("click",()=>{

if(bgMusic.paused){

bgMusic.play();

musicBtn.innerHTML="⏸ Pause Our Song";

}else{

bgMusic.pause();

musicBtn.innerHTML="🎵 Play Our Song";

}

});

}

/* ==========================================
   TYPING LETTER
========================================== */

const loveLetter = `

My Dearest Avi ❤️,

Happy Girlfriend Day, My Love.

There are thousands of words in this world,
yet none of them are enough to explain
how much you truly mean to me.

You are my favourite hello,
my hardest goodbye,
my biggest happiness,
and my most beautiful blessing.

Thank you for every smile,
every laugh,
every memory,
and every moment we've shared.

Whenever life becomes difficult,
always remember this...

You will never face it alone.

I'll always be standing beside you.

No matter where life takes us,
my heart will always choose you.

Again.

Again.

And Forever.

I Love You ❤️

— Manan

`;

let letterIndex=0;

function typeLetter(){

if(!typingLetter) return;

if(letterIndex<loveLetter.length){

typingLetter.innerHTML+=loveLetter.charAt(letterIndex);

letterIndex++;

setTimeout(typeLetter,40);

}

}

/* ==========================================
   START JOURNEY BUTTON
========================================== */

const startJourney=document.getElementById("startJourney");

if(startJourney){

startJourney.addEventListener("click",()=>{

document
.getElementById("ourStory")
.scrollIntoView({

behavior:"smooth"

});

if(typingLetter.innerHTML===""){

setTimeout(typeLetter,1200);

}

});

} 

/* ==========================================
   LOVE TIMER
========================================== */

const startDate = new Date("2025-02-26T00:00:00");

function updateLoveTimer(){

const now = new Date();

const diff = now - startDate;

const days = Math.floor(diff / (1000*60*60*24));

const hours = Math.floor(
(diff/(1000*60*60))%24
);

const minutes = Math.floor(
(diff/(1000*60))%60
);

const seconds = Math.floor(
(diff/1000)%60
);

document.getElementById("days").textContent =
String(days).padStart(3,"0");

document.getElementById("hours").textContent =
String(hours).padStart(2,"0");

document.getElementById("minutes").textContent =
String(minutes).padStart(2,"0");

document.getElementById("seconds").textContent =
String(seconds).padStart(2,"0");

}

updateLoveTimer();

setInterval(updateLoveTimer,1000);

/* ==========================================
   SCROLL REVEAL
========================================== */

const reveals =
document.querySelectorAll(".reveal");

function revealOnScroll(){

reveals.forEach((item)=>{

const top =
item.getBoundingClientRect().top;

const visible =
window.innerHeight-120;

if(top<visible){

item.classList.add("active");

}

});

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

/* ==========================================
   FLOATING HEARTS
========================================== */

function createHeart(){

const hearts =
document.querySelector(".floating-hearts");

if(!hearts) return;

const heart =
document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="absolute";

heart.style.left=
Math.random()*100+"vw";

heart.style.bottom="-40px";

heart.style.fontSize=
(18+Math.random()*24)+"px";

heart.style.opacity=.8;

heart.style.animation=
`floatHeart ${6+Math.random()*5}s linear forwards`;

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},11000);

}

setInterval(createHeart,700);

/* ==========================================
   HEART ANIMATION
========================================== */

const style =
document.createElement("style");

style.innerHTML=`

@keyframes floatHeart{

0%{

transform:
translateY(0)
rotate(0deg);

opacity:0;

}

20%{

opacity:1;

}

100%{

transform:
translateY(-110vh)
rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style); 

/* ==========================================
   GIFT BOX
========================================== */

if(giftBox){

giftBox.addEventListener("click",()=>{

giftBox.classList.add("open");

setTimeout(()=>{

giftMessage.style.display="block";

giftMessage.scrollIntoView({

behavior:"smooth",
block:"center"

});

createConfetti();

},700);

});

}

/* ==========================================
   OPEN WHEN CARDS
========================================== */

const notes=document.querySelectorAll(".note-card");

notes.forEach((card)=>{

card.addEventListener("click",()=>{

card.classList.toggle("active");

if(card.classList.contains("active")){

card.style.transform="scale(1.05)";

card.style.boxShadow=
"0 25px 60px rgba(255,105,180,.35)";

}else{

card.style.transform="";

card.style.boxShadow="";

}

});

});

/* ==========================================
   CONFETTI
========================================== */

function createConfetti(){

for(let i=0;i<80;i++){

const confetti=document.createElement("div");

confetti.style.position="fixed";

confetti.style.left=Math.random()*100+"vw";

confetti.style.top="-20px";

confetti.style.width="10px";

confetti.style.height="10px";

const colors=[
"#ff4f87",
"#ffd700",
"#ffb6c1",
"#ffffff",
"#ff8fab"
];

confetti.style.background=
colors[Math.floor(Math.random()*colors.length)];

confetti.style.borderRadius=
Math.random()>0.5?"50%":"2px";

confetti.style.zIndex="99999";

confetti.style.pointerEvents="none";

confetti.style.animation=
`fall ${4+Math.random()*3}s linear forwards`;

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.remove();

},7000);

}

}

const confettiStyle=document.createElement("style");

confettiStyle.innerHTML=`

@keyframes fall{

0%{

transform:
translateY(-20px)
rotate(0deg);

opacity:1;

}

100%{

transform:
translateY(110vh)
rotate(720deg);

opacity:0;

}

}

`;

document.head.appendChild(confettiStyle); 

/* ==========================================
   FINAL SURPRISE
========================================== */

if(finalButton){

finalButton.addEventListener("click",()=>{

endingScreen.style.display="flex";

document.body.style.overflow="hidden";

launchFireworks();

setTimeout(()=>{

createConfetti();

},500);

});

}

/* ==========================================
   RESTART JOURNEY
========================================== */

if(restartJourney){

restartJourney.addEventListener("click",()=>{

endingScreen.style.display="none";

document.body.style.overflow="auto";

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

/* ==========================================
   FIREWORKS
========================================== */

function launchFireworks(){

for(let i=0;i<25;i++){

setTimeout(()=>{

createFirework();

},i*180);

}

}

function createFirework(){

const firework=document.createElement("div");

firework.style.position="fixed";

firework.style.left=Math.random()*100+"vw";

firework.style.top=(20+Math.random()*50)+"vh";

firework.style.width="14px";

firework.style.height="14px";

firework.style.borderRadius="50%";

firework.style.pointerEvents="none";

firework.style.zIndex="999999";

const colors=[
"#ff4f87",
"#ffd700",
"#ffffff",
"#ff80ab",
"#87cefa",
"#ffb6c1"
];

firework.style.background=
colors[Math.floor(Math.random()*colors.length)];

firework.style.boxShadow=
"0 0 35px currentColor";

firework.style.animation=
"explode .9s ease-out forwards";

document.body.appendChild(firework);

setTimeout(()=>{

firework.remove();

},1000);

}

const fireworkStyle=document.createElement("style");

fireworkStyle.innerHTML=`

@keyframes explode{

0%{

transform:scale(.2);

opacity:1;

}

50%{

transform:scale(3);

opacity:1;

}

100%{

transform:scale(6);

opacity:0;

}

}

`;

document.head.appendChild(fireworkStyle); 

/* ==========================================
   SPARKLES
========================================== */

function createSparkle(){

const sparkle=document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";

sparkle.style.left=Math.random()*100+"vw";

sparkle.style.top=Math.random()*100+"vh";

sparkle.style.fontSize=(10+Math.random()*18)+"px";

sparkle.style.pointerEvents="none";

sparkle.style.zIndex="9999";

sparkle.style.opacity="0";

sparkle.style.animation="sparkleAnim 2.5s ease forwards";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},2500);

}

setInterval(createSparkle,1500);

/* ==========================================
   BUTTON RIPPLE
========================================== */

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=(e.clientX-rect.left-size/2)+"px";

ripple.style.top=(e.clientY-rect.top-size/2)+"px";

ripple.style.position="absolute";

ripple.style.borderRadius="50%";

ripple.style.background="rgba(255,255,255,.45)";

ripple.style.transform="scale(0)";

ripple.style.animation="ripple .7s linear";

ripple.style.pointerEvents="none";

this.style.position="relative";

this.style.overflow="hidden";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});

/* ==========================================
   EASTER EGG
========================================== */

let clickCount=0;

document.querySelector(".hero-title")?.addEventListener("click",()=>{

clickCount++;

if(clickCount===5){

alert("❤️ Surprise! Avi, you'll always be my favourite person. ❤️");

clickCount=0;

}

});

/* ==========================================
   EXTRA ANIMATIONS
========================================== */

const extraStyle=document.createElement("style");

extraStyle.innerHTML=`

@keyframes sparkleAnim{

0%{

opacity:0;

transform:scale(.5);

}

30%{

opacity:1;

}

100%{

opacity:0;

transform:translateY(-50px) scale(1.6);

}

}

@keyframes ripple{

to{

transform:scale(4);

opacity:0;

}

}

`;

document.head.appendChild(extraStyle);

/* ==========================================
   FINISHED ❤️
========================================== */

console.log("Happy Girlfriend Day ❤️"); 

/* ==========================================
   LOVE GAMES
   PART 4C-a
========================================== */

let heartScore = 0;
let heartFinished = false;

/* ---------- Collect Hearts ---------- */

const heartArea = document.getElementById("heartArea");
const scoreText = document.getElementById("score");

function spawnHeart(){

if(!heartArea || heartFinished) return;

const heart = document.createElement("div");

heart.className = "falling-heart";

heart.innerHTML = "❤️";

heart.style.left = Math.random()*90 + "%";
heart.style.top = "-40px";

heartArea.appendChild(heart);

let position = -40;

const fall = setInterval(()=>{

position += 3;

heart.style.top = position + "px";

if(position > heartArea.clientHeight){

clearInterval(fall);

heart.remove();

}

},20);

heart.onclick = ()=>{

clearInterval(fall);

heart.remove();

heartScore++;

scoreText.textContent = heartScore;

if(heartScore >= 50){

heartFinished = true;

document.getElementById("heartDone").textContent = "✅";

alert("❤️ You collected all the hearts!");

checkReward();

}

};

}

setInterval(spawnHeart,700);

/* ---------- Love Wheel ---------- */

const rewards = [

"🍫 Chocolate Date",

"🎬 Movie Night",

"🌹 100 Hugs",

"🍕 Pizza Date",

"💍 Surprise Gift",

"❤️ Unlimited Love",

"🍦 Ice Cream Date",

"🎁 Mystery Surprise"

];

const spinBtn = document.getElementById("spinWheel");
const wheel = document.getElementById("loveWheel");
const wheelPrize = document.getElementById("wheelPrize");

let wheelFinished = false;

if(spinBtn){

spinBtn.onclick = ()=>{

const angle = 3600 + Math.random()*360;

wheel.style.transform =
`rotate(${angle}deg)`;

const prize =
rewards[Math.floor(Math.random()*rewards.length)];

setTimeout(()=>{

wheelPrize.innerHTML =
"🎉 " + prize;

if(!wheelFinished){

wheelFinished = true;

document.getElementById("wheelDone").textContent="✅";

checkReward();

}

},5000);

};

} 

/* ==========================================
   HIDDEN HEARTS
========================================== */

let hiddenFound = 0;
let hiddenFinished = false;

const hiddenArea = document.getElementById("hiddenArea");
const hiddenHearts = document.querySelectorAll(".hidden-heart");

if(hiddenArea){

hiddenHearts.forEach((heart)=>{

heart.style.left =
Math.random()*90 + "%";

heart.style.top =
Math.random()*90 + "%";

heart.addEventListener("click",()=>{

if(heart.classList.contains("found")) return;

heart.classList.add("found");

heart.style.opacity="0";

hiddenFound++;

document.getElementById("hiddenCount").textContent =
hiddenFound;

if(hiddenFound===10){

hiddenFinished=true;

document.getElementById("hiddenDone").textContent="✅";

document.getElementById("hiddenMessage").innerHTML=

"💖 You found every hidden heart!";

checkReward();

}

});

});

}

/* ==========================================
   QUIZ
========================================== */

let quizScore = 0;
let quizFinished = false;

const quizOptions =
document.querySelectorAll(".quizOption");

quizOptions.forEach((button)=>{

button.addEventListener("click",()=>{

const question =
button.parentElement;

if(question.classList.contains("answered")) return;

question.classList.add("answered");

if(button.dataset.correct==="true"){

quizScore++;

button.style.background="#4CAF50";

button.style.color="white";

}else{

button.style.background="#F44336";

button.style.color="white";

}

const answered =
document.querySelectorAll(".answered").length;

if(answered===3){

document.getElementById("quizScore").innerHTML=

`❤️ Score: ${quizScore} / 3`;

quizFinished=true;

document.getElementById("quizDone").textContent="✅";

checkReward();

}

});

});

/* ==========================================
   GRAND REWARD
========================================== */

function checkReward(){

if(
heartFinished &&
wheelFinished &&
hiddenFinished &&
quizFinished
){

const unlockBtn =
document.getElementById("unlockReward");

unlockBtn.disabled = false;

unlockBtn.innerHTML =
"🎁 Open Grand Reward ❤️";

unlockBtn.classList.add("success");

}

}

/* ==========================================
   OPEN REWARD
========================================== */

const unlockReward =
document.getElementById("unlockReward");

if(unlockReward){

unlockReward.addEventListener("click",()=>{

if(unlockReward.disabled) return;

document.getElementById("rewardBox").style.display="block";

document.getElementById("rewardBox")
.scrollIntoView({

behavior:"smooth",
block:"center"

});

createConfetti();

launchFireworks();

});

}

/* ==========================================
   CELEBRATION
========================================== */

function celebrateLove(){

for(let i=0;i<25;i++){

setTimeout(()=>{

createSparkle();

},i*120);

}

}

if(unlockReward){

unlockReward.addEventListener("click",()=>{

celebrateLove();

});

}

/* ==========================================
   LOVE MESSAGE
========================================== */

console.log(
"❤️ Congratulations Avi ❤️"
);

console.log(
"Forever Yours, Manan ❤️"
);