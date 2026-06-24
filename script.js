const loadingScreen = document.getElementById("loading-screen");
const giftSection = document.getElementById("gift-section");
const cakeSection = document.getElementById("cake-section");
const messageSection = document.getElementById("message-section");
const gallerySection = document.getElementById("gallery-section");
const qualitiesSection = document.getElementById("qualities-section");
const voiceSection = document.getElementById("voice-section");
const journeySection = document.getElementById("journey-section");
const finalSection = document.getElementById("final-section");

const giftBox = document.getElementById("giftBox");
const continueBtn = document.getElementById("continueBtn");
const qualitiesBtn = document.getElementById("qualitiesBtn");
const voiceBtn = document.getElementById("voiceBtn");
const journeyBtn = document.getElementById("journeyBtn");
const finalBtn = document.getElementById("finalBtn");
const playVoice = document.getElementById("playVoice");
const musicBtn = document.getElementById("musicBtn");

const title = document.getElementById("birthday-title");
const text = document.getElementById("birthday-text");

const bgMusic = document.getElementById("bgMusic");
const voiceNote = document.getElementById("voiceNote");

const slides = document.querySelectorAll(".slide");
const daysCounter = document.getElementById("daysCounter");


// Loading Screen
setTimeout(() => {
    loadingScreen.classList.add("hidden");
    giftSection.classList.remove("hidden");
}, 4000);


// Gift Open
giftBox.addEventListener("click", () => {

    bgMusic.play();

    giftSection.classList.add("hidden");
    cakeSection.classList.remove("hidden");
    startCakeBalloons();

    setTimeout(() => {

        cakeSection.classList.add("hidden");
        messageSection.classList.remove("hidden");

        startTyping();

    }, 5000);

});


// Typewriter
function startTyping() {

    const heading = "Happy Birthday Shanee 🎉";

    const para =
    "Today is all about celebrating the wonderful person you are, Prachi.";

    let i = 0;

    let headingInterval = setInterval(() => {

        title.innerHTML += heading.charAt(i);

        i++;

        if(i >= heading.length){

            clearInterval(headingInterval);

            let j = 0;

            let paraInterval = setInterval(() => {

                text.innerHTML += para.charAt(j);

                j++;

                if(j >= para.length){
                    clearInterval(paraInterval);
                }

            },50);

        }

    },100);

}


// Message -> Gallery

continueBtn.addEventListener("click",()=>{

    messageSection.classList.add("hidden");
    gallerySection.classList.remove("hidden");

});


// Slideshow

let currentSlide = 0;

setInterval(()=>{

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");

},3000);


// Gallery -> Qualities

qualitiesBtn.addEventListener("click",()=>{

    gallerySection.classList.add("hidden");
    qualitiesSection.classList.remove("hidden");

});


// Qualities -> Voice

voiceBtn.addEventListener("click",()=>{

    qualitiesSection.classList.add("hidden");
    voiceSection.classList.remove("hidden");

});


// Voice Play

playVoice.addEventListener("click",()=>{

    bgMusic.pause();

    voiceNote.currentTime = 0;

    voiceNote.play();

});


// Voice End

voiceNote.addEventListener("ended",()=>{

    bgMusic.play();

});


// Music Button

musicBtn.addEventListener("click",()=>{

    if(bgMusic.paused){
        bgMusic.play();
    }else{
        bgMusic.pause();
    }

});


// Voice -> Journey

journeyBtn.addEventListener("click",()=>{

    voiceSection.classList.add("hidden");
    journeySection.classList.remove("hidden");

    calculateDays();

});


// Friendship Days

function calculateDays(){

    const startDate = new Date("2026-01-01");

    const today = new Date();

    const diff = today - startDate;

    const days = Math.floor(
        diff / (1000*60*60*24)
    );

    daysCounter.innerHTML =
    `${days} Days Of Amazing Friendship ❤️`;

}


// Journey -> Final

finalBtn.addEventListener("click",()=>{

    journeySection.classList.add("hidden");
    finalSection.classList.remove("hidden");

    startHearts();

    startBalloons();

    startFireworks();

});


// Hearts

function startHearts(){

    const container =
    document.querySelector(".hearts-container");

    setInterval(()=>{

        let heart =
        document.createElement("div");

        heart.innerHTML = "💛";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.bottom="-50px";
        heart.style.fontSize=
        Math.random()*25+20+"px";

        heart.style.animation=
        "floatHeart 6s linear forwards";

        container.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },6000);

    },300);

}


// Balloons

function startBalloons(){

    setInterval(()=>{

        let balloon =
        document.createElement("div");

        balloon.innerHTML="🎈";

        balloon.style.position="fixed";
        balloon.style.left=
        Math.random()*100+"vw";

        balloon.style.bottom="-100px";

        balloon.style.fontSize="40px";

        balloon.style.animation=
        "balloonMove 8s linear forwards";

        document.body.appendChild(balloon);

        setTimeout(()=>{
            balloon.remove();
        },8000);

    },1000);

}


// Fireworks

function startFireworks(){

    const canvas =
    document.getElementById("fireworks");

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    setInterval(()=>{

        const x =
        Math.random()*canvas.width;

        const y =
        Math.random()*canvas.height/2;

        ctx.beginPath();

        ctx.arc(x,y,5,0,Math.PI*2);

        ctx.fillStyle="gold";

        ctx.fill();

        setTimeout(()=>{
            ctx.clearRect(
                x-40,y-40,80,80
            );
        },500);

    },200);

}


// Animations

const style = document.createElement("style");

style.innerHTML = `

@keyframes floatHeart{

0%{
transform:translateY(0);
opacity:1;
}

100%{
transform:translateY(-110vh);
opacity:0;
}

}

@keyframes balloonMove{

0%{
transform:translateY(0);
}

100%{
transform:translateY(-120vh);
}

}

`;

document.head.appendChild(style);
function startCakeBalloons(){

    setInterval(()=>{

        let balloon =
        document.createElement("div");

        balloon.innerHTML="🎈";

        balloon.style.position="fixed";

        balloon.style.left=
        Math.random()*100+"vw";

        balloon.style.bottom="-50px";

        balloon.style.fontSize="35px";

        balloon.style.animation=
        "balloonMove 8s linear forwards";

        document.body.appendChild(balloon);

        setTimeout(()=>{
            balloon.remove();
        },8000);

    },1500);

}