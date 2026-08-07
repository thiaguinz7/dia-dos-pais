/* ===========================================
   MÚSICA
=========================================== */

const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

let playing = false;

music.volume = 0.35;

musicButton.addEventListener("click", () => {

    if (playing) {

        music.pause();

        musicButton.textContent = "▶";

    } else {

        music.play();

        musicButton.textContent = "⏸";

    }

    playing = !playing;

});

/* ===========================================
   ROLAGEM SUAVE
=========================================== */

document.querySelectorAll("[data-scroll]").forEach(button => {

    button.addEventListener("click", () => {

        const target = document.querySelector(button.dataset.scroll);

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/* ===========================================
   CARTA
=========================================== */

const letter = `

Pai,

Hoje quero agradecer por tudo o que você fez por mim.

Obrigado pelos conselhos, pela proteção, pelo carinho e por sempre estar ao meu lado.

Você é um exemplo de força, dedicação e amor.

Tenho muito orgulho de ser seu filho.

Que Deus continue iluminando sua vida, dando saúde, paz e muitos momentos felizes.

Feliz Dia dos Pais!

Eu te amo. 💙

`;

const typedLetter = document.getElementById("typedLetter");

let position = 0;

function typeLetter(){

    if(position < letter.length){

        typedLetter.textContent += letter.charAt(position);

        position++;

        setTimeout(typeLetter,35);

    }

}

window.addEventListener("load",()=>{

    typeLetter();

});
/* ===========================================
   CANVAS
=========================================== */

const starsCanvas = document.getElementById("stars");
const leavesCanvas = document.getElementById("leaves");

const starsCtx = starsCanvas.getContext("2d");
const leavesCtx = leavesCanvas.getContext("2d");

/* ===========================================
   AJUSTAR TAMANHO
=========================================== */

function resizeCanvas(){

    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;

    leavesCanvas.width = window.innerWidth;
    leavesCanvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

/* ===========================================
   ESTRELAS
=========================================== */

const stars = [];

for(let i=0;i<180;i++){

    stars.push({

        x:Math.random()*starsCanvas.width,

        y:Math.random()*starsCanvas.height,

        r:Math.random()*2+0.5,

        alpha:Math.random(),

        speed:Math.random()*0.02+0.005

    });

}

function drawStars(){

    starsCtx.clearRect(0,0,starsCanvas.width,starsCanvas.height);

    stars.forEach(star=>{

        star.alpha += star.speed;

        if(star.alpha>1 || star.alpha<0){

            star.speed *= -1;

        }

        starsCtx.beginPath();

        starsCtx.arc(star.x,star.y,star.r,0,Math.PI*2);

        starsCtx.fillStyle=`rgba(255,255,255,${Math.abs(star.alpha)})`;

        starsCtx.fill();

    });

}

/* ===========================================
   FOLHAS
=========================================== */

const leaves=[];

for(let i=0;i<35;i++){

    leaves.push({

        x:Math.random()*leavesCanvas.width,

        y:Math.random()*leavesCanvas.height,

        size:10+Math.random()*12,

        speed:1+Math.random()*2,

        drift:(Math.random()-0.5)*1.5,

        angle:Math.random()*360,

        rotation:(Math.random()-0.5)*2

    });

}

function drawLeaves(){

    leavesCtx.clearRect(0,0,leavesCanvas.width,leavesCanvas.height);

    leaves.forEach(leaf=>{

        leaf.y += leaf.speed;

        leaf.x += leaf.drift;

        leaf.angle += leaf.rotation;

        if(leaf.y>leavesCanvas.height+30){

            leaf.y=-30;

            leaf.x=Math.random()*leavesCanvas.width;

        }

        leavesCtx.save();

        leavesCtx.translate(leaf.x,leaf.y);

        leavesCtx.rotate(leaf.angle*Math.PI/180);

        leavesCtx.fillStyle="#d4af37";

        leavesCtx.beginPath();

        leavesCtx.ellipse(0,0,leaf.size,leaf.size/2,0,0,Math.PI*2);

        leavesCtx.fill();

        leavesCtx.restore();

    });

}

/* ===========================================
   LOOP
=========================================== */

function animateBackground(){

    drawStars();

    drawLeaves();

    requestAnimationFrame(animateBackground);

}

animateBackground();

/* ===========================================
   BRILHOS AO CLICAR
=========================================== */

document.addEventListener("click",(e)=>{

    for(let i=0;i<10;i++){

        const spark=document.createElement("div");

        spark.style.position="fixed";
        spark.style.left=e.clientX+"px";
        spark.style.top=e.clientY+"px";
        spark.style.width="6px";
        spark.style.height="6px";
        spark.style.borderRadius="50%";
        spark.style.background="#FFD700";
        spark.style.pointerEvents="none";
        spark.style.zIndex="9999";

        document.body.appendChild(spark);

        const x=(Math.random()-0.5)*120;
        const y=(Math.random()-0.5)*120;

        spark.animate([

            {
                transform:"translate(0,0)",
                opacity:1
            },

            {
                transform:`translate(${x}px,${y}px)`,
                opacity:0
            }

        ],{

            duration:700,

            easing:"ease-out"

        });

        setTimeout(()=>{

            spark.remove();

        },700);

    }

});
/* ===========================================
   LIGHTBOX
=========================================== */

const galleryImages = [...document.querySelectorAll(".gallery-item")];

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeLightbox");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let current = 0;

/* =========================================== */

function openLightbox(index){

    current = index;

    lightboxImg.src = galleryImages[index].src;

    lightbox.classList.add("active");

}

/* =========================================== */

galleryImages.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        openLightbox(index);

    });

});

/* =========================================== */

function showImage(){

    lightboxImg.src = galleryImages[current].src;

}

/* =========================================== */

nextBtn.addEventListener("click",()=>{

    current++;

    if(current >= galleryImages.length){

        current = 0;

    }

    showImage();

});

/* =========================================== */

prevBtn.addEventListener("click",()=>{

    current--;

    if(current < 0){

        current = galleryImages.length - 1;

    }

    showImage();

});

/* =========================================== */

closeBtn.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.classList.remove("active");

    }

});

/* ===========================================
   TECLADO
=========================================== */

document.addEventListener("keydown",(e)=>{

    if(!lightbox.classList.contains("active")) return;

    if(e.key==="Escape"){

        lightbox.classList.remove("active");

    }

    if(e.key==="ArrowRight"){

        nextBtn.click();

    }

    if(e.key==="ArrowLeft"){

        prevBtn.click();

    }

});

/* ===========================================
   SWIPE NO CELULAR
=========================================== */

let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener("touchstart",(e)=>{

    touchStartX = e.changedTouches[0].clientX;

});

lightbox.addEventListener("touchend",(e)=>{

    touchEndX = e.changedTouches[0].clientX;

    if(touchStartX - touchEndX > 50){

        nextBtn.click();

    }

    if(touchEndX - touchStartX > 50){

        prevBtn.click();

    }

});

/* ===========================================
   PRÉ-CARREGAR IMAGENS
=========================================== */

galleryImages.forEach(img=>{

    const preload = new Image();

    preload.src = img.src;

});
/* ===========================================
   FOGOS DE ARTIFÍCIO
=========================================== */

const fireCanvas = document.getElementById("fireCanvas");
const fireCtx = fireCanvas.getContext("2d");

function resizeFireCanvas(){

    fireCanvas.width = window.innerWidth;
    fireCanvas.height = window.innerHeight;

}

resizeFireCanvas();

window.addEventListener("resize", resizeFireCanvas);

const particles = [];

class FireParticle{

    constructor(x,y,color){

        this.x = x;
        this.y = y;

        this.color = color;

        this.radius = Math.random()*3+2;

        const angle = Math.random()*Math.PI*2;
        const speed = Math.random()*6+2;

        this.vx = Math.cos(angle)*speed;
        this.vy = Math.sin(angle)*speed;

        this.alpha = 1;

    }

    update(){

        this.x += this.vx;
        this.y += this.vy;

        this.vy += 0.05;

        this.alpha -= 0.015;

    }

    draw(){

        fireCtx.save();

        fireCtx.globalAlpha = this.alpha;

        fireCtx.beginPath();

        fireCtx.arc(this.x,this.y,this.radius,0,Math.PI*2);

        fireCtx.fillStyle = this.color;

        fireCtx.fill();

        fireCtx.restore();

    }

}

function createFirework(){

    const colors = [

        "#FFD700",
        "#4FC3F7",
        "#FFFFFF",
        "#90CAF9",
        "#FFE082"

    ];

    const color = colors[Math.floor(Math.random()*colors.length)];

    const x = Math.random()*fireCanvas.width;
    const y = Math.random()*fireCanvas.height*0.5+80;

    for(let i=0;i<90;i++){

        particles.push(new FireParticle(x,y,color));

    }

}

function animateFireworks(){

    fireCtx.clearRect(0,0,fireCanvas.width,fireCanvas.height);

    particles.forEach((particle,index)=>{

        particle.update();
        particle.draw();

        if(particle.alpha<=0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

/* ===========================================
   INICIAR FOGOS
=========================================== */

const ending = document.getElementById("ending");

const endingObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            createFirework();

            setInterval(createFirework,1000);

        }

    });

},{
    threshold:0.5
});

endingObserver.observe(ending);

/* ===========================================
   REVELAR SEÇÕES
=========================================== */

const revealObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("fade-up");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll("section").forEach(section=>{

    revealObserver.observe(section);

});

/* ===========================================
   FADE-IN DA MÚSICA
=========================================== */

function fadeInMusic(){

    if(!music) return;

    music.volume = 0;

    music.play();

    const fade = setInterval(()=>{

        if(music.volume >= 0.35){

            music.volume = 0.35;

            clearInterval(fade);

            return;

        }

        music.volume += 0.02;

    },120);

}

musicButton.addEventListener("click",()=>{

    if(!playing){

        fadeInMusic();

    }

});
/* ===========================================
   CURSOR COM BRILHO
=========================================== */

document.addEventListener("mousemove",(e)=>{

    if(Math.random()>0.93){

        const glow=document.createElement("div");

        glow.style.position="fixed";
        glow.style.left=e.clientX+"px";
        glow.style.top=e.clientY+"px";
        glow.style.width="8px";
        glow.style.height="8px";
        glow.style.borderRadius="50%";
        glow.style.background="#FFD700";
        glow.style.pointerEvents="none";
        glow.style.zIndex="9999";
        glow.style.boxShadow="0 0 15px #FFD700";

        document.body.appendChild(glow);

        glow.animate([

            {
                transform:"scale(1)",
                opacity:1
            },

            {
                transform:"scale(3)",
                opacity:0
            }

        ],{

            duration:600,
            easing:"ease-out"

        });

        setTimeout(()=>{

            glow.remove();

        },600);

    }

});

/* ===========================================
   PRÉ-CARREGAR IMAGENS
=========================================== */

window.addEventListener("load",()=>{

    document.querySelectorAll("img").forEach(img=>{

        const preload=new Image();

        preload.src=img.src;

    });

});

/* ===========================================
   MENSAGEM NO CONSOLE
=========================================== */

console.clear();

console.log("%c💙 Feliz Dia dos Pais 💙",
"font-size:28px;color:#4FC3F7;font-weight:bold;");

console.log("%cEste site foi feito com muito carinho.",
"font-size:16px;color:#FFD700;");

/* ===========================================
   AJUSTES FINAIS
=========================================== */

window.addEventListener("load",()=>{

    resizeCanvas();

    resizeFireCanvas();

});

/* ===========================================
   REINICIAR HOMENAGEM
=========================================== */

const restartButton = document.querySelector("#ending button");

if(restartButton){

    restartButton.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}