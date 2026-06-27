/*==============================
 ANIMACIÓN AL HACER SCROLL
===============================*/

const elementos = document.querySelectorAll(
'.card, .trend, .post, .beneficio, .dato, .formulario'
);

const mostrarElemento = () => {

    elementos.forEach(elemento=>{

        const posicion = elemento.getBoundingClientRect().top;
        const pantalla = window.innerHeight - 120;

        if(posicion < pantalla){

            elemento.classList.add("mostrar");

        }

    });

}

window.addEventListener("scroll",mostrarElemento);

mostrarElemento();

/*==============================
 CONTADORES
===============================*/

const numeros=document.querySelectorAll(".dato h2");

const animarNumero=(numero)=>{

    const texto=numero.innerText;

    const objetivo=parseInt(texto);

    if(isNaN(objetivo)) return;

    let contador=0;

    const incremento=Math.ceil(objetivo/80);

    const actualizar=()=>{

        contador+=incremento;

        if(contador>=objetivo){

            numero.innerText=texto;

        }else{

            numero.innerText=contador+"+";

            requestAnimationFrame(actualizar);

        }

    }

    actualizar();

}

const observar=new IntersectionObserver((entradas)=>{

entradas.forEach(entrada=>{

if(entrada.isIntersecting){

animarNumero(
entrada.target
);

observar.unobserve(
entrada.target
);

}

});

});

numeros.forEach(numero=>{

observar.observe(numero);

});

/*==============================
 HEADER
===============================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>40){

header.style.padding="12px 8%";

header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

}else{

header.style.padding="18px 8%";

header.style.boxShadow="0 5px 20px rgba(0,0,0,.05)";

}

});

/*==============================
 BOTÓN SUBIR
===============================*/

const boton=document.createElement("div");

boton.innerHTML="⬆";

boton.className="subir";

document.body.appendChild(boton);

boton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

boton.classList.add("activo");

}else{

boton.classList.remove("activo");

}

});