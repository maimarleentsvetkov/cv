// Pildikarussell: igal klõpsul kuvatakse järgmine pilt.
const pildid = [
  { src: "pildid/foto1.svg", alt: "Mai Marleen Tsvetkov" },
  { src: "pildid/foto2.svg?v=2", alt: "Mai Marleen kassipoegadega" }
];

let praegunePilt = 0;
const pilt = document.getElementById("karusselli-pilt");
const karussell = document.getElementById("pildikarussell");

// Laadime pildid ette, et vahetamine oleks kiirem.
pildid.forEach(function (element) {
  const eelvaade = new Image();
  eelvaade.src = element.src;
});

karussell.addEventListener("click", function () {
  praegunePilt = (praegunePilt + 1) % pildid.length;
  pilt.src = pildid[praegunePilt].src;
  pilt.alt = pildid[praegunePilt].alt;
});
