const setaEsquerda = document.getElementsByClassName("esquerda")[0];
const setaDireita = document.getElementsByClassName("direita")[0];
const setas = document.querySelectorAll(".seta")

const pagina = document.getElementById("pagina");
const mascaraBkg = document.getElementById("mascaraBkg");
const tituloPrincipal = document.getElementsByTagName("h1")[0];
const btnSaiba = document.getElementsByClassName("btnSaiba")[0];
const divBullets = document.querySelectorAll("#bulletIndication > div");

let telas = [
  {
    url: "./src/image/1_img.jpg",
    corFundo: "#00800040",
    titulo: "Titulo 1",
    corBtn: "green",
  },
  {
    url: "./src/image/2_img.jpg",
    corFundo: "#ff450040",
    titulo: "Titulo 2",
    corBtn: "orangered",
  },
  {
    url: "./src/image/3_img.jpg",
    corFundo: "#80008040",
    titulo: "Titulo 3",
    corBtn: "purple",
  },
  {
    url: "./src/image/4_img.jpg",
    corFundo: "#a52a2a40",
    titulo: "Titulo 4",
    corBtn: "brown",
  },
  {
    url: "./src/image/5_img.jpg",
    corFundo: "#00808040",
    titulo: "Titulo 5",
    corBtn: "teal",
  },
];

pagina.style.backgroundColor = telas[0].corFundo;
mascaraBkg.style.background = `url(${telas[0].url}) no-repeat center center`;

let estilizarItens = (indice) => {
  pagina.style.backgroundColor = telas[indice].corFundo;
  tituloPrincipal.textContent = telas[indice].titulo;
  btnSaiba.style.color = telas[indice].corBtn;

  divBullets.forEach(function (item) {
    item.classList.remove("active");
  });
  divBullets[indice].classList.add("active");
};

let apontador = 0;


setas.forEach(function(item){
  item.addEventListener('mouseover', () => item.style.filter = "invert(1)")
  item.addEventListener('mouseout', () => item.style.filter = "invert(0)")
})


// Botões laterais do carrossel

setaDireita.addEventListener("click", function () {
  if(apontador < telas.length - 1){
  apontador++;
  }
  mascaraBkg.style.background = `url(${telas[apontador].url}) no-repeat center center`;
  if (apontador === telas.length - 1) {
    setaDireita.style.display = "none";
  } else {
    setaEsquerda.style.display = "flex";
  }

  estilizarItens(apontador);
});

setaEsquerda.addEventListener("click", function () {
  if(apontador !== 0){
    apontador--
  }
  mascaraBkg.style.background = `url(${telas[apontador].url}) no-repeat center center`;

  console.log("Apertando esquerdo", apontador);

  if (apontador === 0) {
    setaEsquerda.style.display = "none";
  } else {
    setaDireita.style.display = "flex";
  }

  estilizarItens(apontador);
});


// Permitir navegação teclas do keyboard

pagina.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    setaDireita.click();
    setaDireita.style.filter = 'invert(1)'
    setTimeout(() => {setaDireita.style.filter = 'invert(0)'}, 100)
  } else if (event.key === "ArrowLeft") {
    setaEsquerda.click();
    setaEsquerda.style.filter = 'invert(1)'
    setTimeout(() => {setaEsquerda.style.filter = 'invert(0)'}, 100)
  }
});

// Navegação pelos indicadores do carrossel (dots)

  divBullets.forEach(function (item, indice) {
    item.style.cursor = "pointer";
    item.addEventListener('click', function(event){
      apontador = indice;
      console.log(indice)
      if(indice >= telas.length - 1){
          setaDireita.style.display = "none"}
      else if(indice < telas.length -1){
        setaEsquerda.style.display = "flex"
      }
      if(indice < telas.length -1){
        setaDireita.style.display = "flex"
      }
      if(indice <= 0){
        setaEsquerda.style.display = "none"
      }else{
        setaEsquerda.style.display = "flex"
      }
      mascaraBkg.style.background = `url(${telas[apontador].url}) no-repeat center center`;
      estilizarItens(apontador)
    })
  });


