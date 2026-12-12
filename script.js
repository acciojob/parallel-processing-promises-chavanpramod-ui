const output = document.getElementById("output");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const btn = document.getElementById("download-images-button");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

if (loading) {
  loading.style.display = "none";
}

function downloadImage(imageObj) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error(`Failed to load image: ${imageObj.url}`));
    img.src = imageObj.url;
  });
}

function downloadImages() {
  if (output) output.innerHTML = "";
  if (errorDiv) errorDiv.textContent = "";
  if (loading) loading.style.display = "block";

  const promises = images.map((image) => downloadImage(image));

  Promise.all(promises)
    .then((loadedImages) => {
      if (loading) loading.style.display = "none";
      if (output) {
        loadedImages.forEach((img) => {
          output.appendChild(img);
        });
      }
    })
    .catch((err) => {
      if (loading) loading.style.display = "none";
      if (errorDiv) {
        errorDiv.textContent = err.message || "Failed to download images.";
      }
    });
}

if (btn) {
  btn.addEventListener("click", downloadImages);
}