// 1. Compte à rebours jusqu'au 17 juillet 2027 à 15h
const dateMariage = new Date("July 17, 2027 15:00:00").getTime();

setInterval(() => {
  const maintenant = new Date().getTime();
  const reste = dateMariage - maintenant;

  if (reste > 0) {
    document.getElementById("jours").textContent = Math.floor(reste / (1000 * 60 * 60 * 24));
    document.getElementById("heures").textContent = Math.floor((reste % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").textContent = Math.floor((reste % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("secondes").textContent = Math.floor((reste % (1000 * 60)) / 1000);
  }
}, 1000);

// 2. Ajout de photo (PC et Mobile)
function ajouterPhoto(event) {
  const fichier = event.target.files[0];
  if (!fichier) return;

  const lecteur = new FileReader();
  lecteur.onload = function (e) {
    const galerie = document.getElementById("liste-photos");
    const div = document.createElement("div");
    div.className = "photo";
    div.innerHTML = `<img src="${e.target.result}" alt="Photo invité"><p>Ajoutée à l'instant</p>`;
    div.onclick = () => ouvrirZoom(e.target.result);
    galerie.prepend(div);
  };
  lecteur.readAsDataURL(fichier);
}

document.getElementById("input-photo").addEventListener("change", ajouterPhoto);
document.getElementById("input-photo-mobile").addEventListener("change", ajouterPhoto);

// 3. Zoom photo (Lightbox)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function ouvrirZoom(src) {
  lightboxImg.src = src;
  lightbox.style.display = "flex";
}

document.querySelectorAll(".photo img").forEach((img) => {
  img.addEventListener("click", () => ouvrirZoom(img.src));
});

lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// 4. Livre d'or
document.getElementById("form-voeu").addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom-voeu").value;
  const message = document.getElementById("message-voeu").value;

  const div = document.createElement("div");
  div.className = "voeu";
  div.innerHTML = `<strong>${nom}</strong><p>${message}</p>`;
  document.getElementById("liste-voeux").prepend(div);

  this.reset();
});

// 5. Confirmation RSVP
document.getElementById("form-rsvp").addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom-rsvp").value;
  document.getElementById("confirmation-rsvp").textContent =
    `Merci ${nom}, votre présence est bien enregistrée !`;
  this.reset();
});
