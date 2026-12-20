document.querySelectorAll(".gif-box img").forEach((img) => {
  const mostrarAviso = () => {
    img.style.display = "none";
    const aviso = img.nextElementSibling;
    if (aviso) aviso.style.display = "flex";
  };

  img.addEventListener("error", mostrarAviso);
  if (img.complete && img.naturalWidth === 0) {
    mostrarAviso();
  }
});