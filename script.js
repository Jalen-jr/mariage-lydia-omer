// Compte à rebours
const dateMariage = new Date("July 17, 2027 15:00:00").getTime();

setInterval(() => {
  const maintenant = new Date().getTime();
  const reste = dateMariage - maintenant;

  if (reste > 0) {
    document.getElementById("jours").textContent = Math.floor(reste / (1000 * 60 * 60 * 24));
    document.getElementById("heures").textContent = String(Math.floor((reste % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");
    document.getElementById("minutes").textContent = String(Math.floor((reste % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
    document.getElementById("secondes").textContent = String(Math.floor((reste % (1000 * 60)) / 1000)).padStart(2, "0");
  }
}, 1000);

// Animation d'apparition des étapes du programme
const etapesProgramme = document.querySelectorAll(".anim-etape");
if ("IntersectionObserver" in window) {
  const observateur = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observateur.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  etapesProgramme.forEach((etape) => observateur.observe(etape));
} else {
  etapesProgramme.forEach((etape) => etape.classList.add("visible"));
}

// Filtres de la galerie
const boutonsFiltre = document.querySelectorAll(".filtre-btn");

boutonsFiltre.forEach((btn) => {
  btn.addEventListener("click", () => {
    boutonsFiltre.forEach((b) => b.classList.remove("actif"));
    btn.classList.add("actif");

    const filtre = btn.dataset.filtre;
    document.querySelectorAll(".carte-photo").forEach((carte) => {
      carte.style.display =
        filtre === "toutes" || carte.dataset.categorie === filtre ? "flex" : "none";
    });
  });
});

// Lightbox + bouton "Voir l'album animé"
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function ouvrirLightbox(src) {
  lightboxImg.src = src;
  lightbox.style.display = "flex";
}

document.querySelectorAll(".carte-photo img").forEach((img) => {
  img.addEventListener("click", () => ouvrirLightbox(img.src));
});

const btnAlbum = document.getElementById("btn-album-anime");
if (btnAlbum) {
  btnAlbum.addEventListener("click", () => {
    const visibleImg = document.querySelector('.carte-photo:not([style*="display: none"]) img');
    if (visibleImg) ouvrirLightbox(visibleImg.src);
  });
}

lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Livre d'or (texte + vidéo, sans vœux fictifs)
const inputVideoVoeu = document.getElementById("video-voeu");
const nomFichierVideo = document.getElementById("nom-fichier-video");
const listeVoeux = document.getElementById("liste-voeux");
const MAX_VIDEO_MO = 50;

function mettreAJourEtatVideVoeux() {
  const videEl = document.getElementById("voeux-vide");
  const aDesCartes = listeVoeux.querySelectorAll(".voeu-carte").length > 0;
  if (videEl) {
    videEl.style.display = aDesCartes ? "none" : "block";
  }
}

if (inputVideoVoeu && nomFichierVideo) {
  inputVideoVoeu.addEventListener("change", () => {
    const fichier = inputVideoVoeu.files[0];
    if (!fichier) {
      nomFichierVideo.textContent = `Aucune vidéo sélectionnée (max ${MAX_VIDEO_MO} Mo)`;
      return;
    }

    if (fichier.size > MAX_VIDEO_MO * 1024 * 1024) {
      window.alert(`La vidéo dépasse ${MAX_VIDEO_MO} Mo.`);
      inputVideoVoeu.value = "";
      nomFichierVideo.textContent = `Aucune vidéo sélectionnée (max ${MAX_VIDEO_MO} Mo)`;
      return;
    }

    nomFichierVideo.textContent = `Vidéo prête : ${fichier.name}`;
  });
}

document.getElementById("form-voeu").addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom-voeu").value.trim();
  const message = document.getElementById("message-voeu").value.trim();
  const fichierVideo = inputVideoVoeu ? inputVideoVoeu.files[0] : null;

  const carte = document.createElement("article");
  carte.className = "voeu-carte";

  const texteEl = document.createElement("p");
  texteEl.className = "voeu-texte";
  texteEl.textContent = `« ${message} »`;
  carte.appendChild(texteEl);

  if (fichierVideo) {
    const videoEl = document.createElement("video");
    videoEl.className = "voeu-video";
    videoEl.src = URL.createObjectURL(fichierVideo);
    videoEl.controls = true;
    videoEl.playsInline = true;
    videoEl.preload = "metadata";
    carte.appendChild(videoEl);
  }

  const piedEl = document.createElement("div");
  piedEl.className = "voeu-pied";
  piedEl.innerHTML = "<span>♥</span> ";
  const auteurEl = document.createElement("span");
  auteurEl.textContent = nom;
  piedEl.appendChild(auteurEl);
  carte.appendChild(piedEl);

  listeVoeux.prepend(carte);
  mettreAJourEtatVideVoeux();

  if (typeof confetti === "function") {
    confetti({ particleCount: 80, spread: 70, colors: ["#C8A232", "#0B1D3A", "#FAF8F3"] });
  }

  this.reset();
  if (nomFichierVideo) {
    nomFichierVideo.textContent = `Aucune vidéo sélectionnée (max ${MAX_VIDEO_MO} Mo)`;
  }
});

// RSVP
document.getElementById("form-rsvp").addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom-rsvp").value;
  document.getElementById("confirmation-rsvp").textContent =
    `Merci ${nom}, votre présence est bien enregistrée.`;
  this.reset();
});

// QR Code
if (typeof QRCode === "function") {
  new QRCode(document.getElementById("qrcode"), {
    text: window.location.href,
    width: 140,
    height: 140,
    colorDark: "#0B1D3A",
    colorLight: "#FFFFFF"
  });
}
