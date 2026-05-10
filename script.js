/* =========================
ARCHIVO: script.js
========================= */

/* AUDIO */

function reproducirAudio(){

    document.getElementById("audio").play();

}

function pausarAudio(){

    document.getElementById("audio").pause();

}

/* ANIMACIONES SCROLL */

window.addEventListener("scroll", function(){

    let cards = document.querySelectorAll(".card, .card-sobre, .proyecto");

    cards.forEach((card) => {

        let posicion = card.getBoundingClientRect().top;

        let pantalla = window.innerHeight;

        if(posicion < pantalla - 100){

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

});

/* EFECTO INICIAL */

const elementos = document.querySelectorAll(".card, .card-sobre, .proyecto");

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(40px)";
    elemento.style.transition = "all 0.6s ease";

});