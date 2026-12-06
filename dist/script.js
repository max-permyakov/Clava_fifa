const dialog = document.querySelector(".media-dialog");

if (typeof dialog.showModal === "function") {
  const videoLink = document.querySelector("[data-video]");
  const photoPanel = dialog.querySelector(".dialog-photo");
  const videoPanel = dialog.querySelector(".dialog-video");
  const photo = photoPanel.querySelector("img");
  const caption = photoPanel.querySelector(".dialog-caption");
  const player = videoPanel.querySelector("iframe");
  let photoLinks = [];
  let photoIndex = 0;
  let opener;

  function showPhoto(index) {
    photoIndex = (index + photoLinks.length) % photoLinks.length;
    const link = photoLinks[photoIndex];
    photo.src = link.href;
    photo.alt = link.querySelector("img").alt;
    caption.textContent = `${photoIndex + 1} из ${photoLinks.length}`;
  }

  function openMedia(link, showMedia) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showMedia();
      dialog.showModal();
    });
  }

  document.querySelectorAll("[data-photo]").forEach((link) => {
    openMedia(link, () => {
      photoLinks = [...link.closest("[data-gallery]").querySelectorAll("[data-photo]")];
      photoPanel.hidden = false;
      videoPanel.hidden = true;
      showPhoto(photoLinks.indexOf(link));
    });
  });

  openMedia(videoLink, () => {
    photoPanel.hidden = true;
    videoPanel.hidden = false;
    player.src = videoLink.href;
  });

  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.querySelector("[data-previous]").addEventListener("click", () => showPhoto(photoIndex - 1));
  dialog.querySelector("[data-next]").addEventListener("click", () => showPhoto(photoIndex + 1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (photoPanel.hidden) return;
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    showPhoto(photoIndex + direction);
  });

  dialog.addEventListener("close", () => {
    player.removeAttribute("src");
    opener?.focus();
  });
}
