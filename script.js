// Pildikarussell: igal klõpsul kuvatakse järgmine pilt.
const pildid = [
  { src: "pildid/foto1.svg", alt: "Profiilipilt" },
  { src: "pildid/foto2.svg?v=2", alt: "Foto kassipoegadega" }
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

// CV andmed laaditakse eraldi JSON-failist.
async function laeCV() {
  try {
    const vastus = await fetch("cv.json");
    if (!vastus.ok) {
      throw new Error("JSON-faili laadimine ebaõnnestus.");
    }
    const cv = await vastus.json();

    // Põhiandmed
    const taisnimi = cv.nimi + " " + cv.perekonnanimi;
    document.title = "Curriculum vitae – " + taisnimi;
    document.getElementById("cv-nimi").textContent = "By " + taisnimi;
    document.getElementById("cv-vanus").textContent =
      cv.vanus === null ? "Vanus: täpsustamata" : "Vanus: " + cv.vanus;

    // Kontaktandmed
    const email = document.getElementById("cv-email");
    email.textContent = cv.email;
    email.href = "mailto:" + cv.email;

    const telefon = document.getElementById("cv-telefon");
    telefon.textContent = cv.telefon;
    telefon.href = "tel:" + cv.telefon.replace(/\s/g, "");

    document.getElementById("cv-minust").textContent = cv.minust;

    // Isikuomaduste massiiv
    const omadused = document.getElementById("cv-isikuomadused");
    cv.isikuomadused.forEach(function (omadus) {
      const li = document.createElement("li");
      li.textContent = omadus;
      omadused.appendChild(li);
    });

    // Hariduse objektide massiiv
    const haridus = document.getElementById("cv-haridus");
    cv.haridus.forEach(function (kirje) {
      const rida = document.createElement("p");
      const periood = document.createElement("span");
      const kool = document.createElement("span");
      periood.textContent = kirje.periood;
      kool.textContent = kirje.kool;
      rida.append(periood, " ", kool);
      haridus.appendChild(rida);
    });

    // Töökogemuse objektide massiiv
    const tookogemus = document.getElementById("cv-tookogemus");
    cv.tookogemus.forEach(function (too) {
      const artikkel = document.createElement("article");
      const pealkiri = document.createElement("h3");
      pealkiri.textContent = too.amet;
      const loend = document.createElement("ul");
      too.ulesanded.forEach(function (ulesanne) {
        const li = document.createElement("li");
        li.textContent = ulesanne;
        loend.appendChild(li);
      });
      artikkel.append(pealkiri, loend);
      tookogemus.appendChild(artikkel);
    });
  } catch (viga) {
    console.error(viga);
    document.getElementById("status").textContent =
      "CV andmete laadimine ebaõnnestus. Palun laadi leht uuesti.";
  }
}

if (document.getElementById("cv-nimi")) {
  laeCV();
}
