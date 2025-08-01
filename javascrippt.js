const upload = document.getElementById("upload");
const gallery = document.getElementById("gallery");
const search = document.getElementById("search");
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

// Show alert
function showAlert(message, duration = 2000) {
  const alertBox = document.getElementById("alert-box");
  alertBox.textContent = message;
  alertBox.classList.add("show");

  setTimeout(() => {
    alertBox.classList.remove("show");
  }, duration);
}

// Upload & Preview
upload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) {
    showAlert(" No file selected");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    const imgSrc = event.target.result;
    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = "User Upload";
    gallery.prepend(img);
    saveToLocalStorage(imgSrc);
    showAlert(" Image uploaded successfully");
  };
  reader.readAsDataURL(file);
});

// Save to LocalStorage
function saveToLocalStorage(imgSrc) {
  let savedImages = JSON.parse(localStorage.getItem("snapnest-images")) || [];
  savedImages.unshift(imgSrc);
  localStorage.setItem("snapnest-images", JSON.stringify(savedImages));
}

// Load on Startup
window.addEventListener("DOMContentLoaded", () => {
  const savedImages = JSON.parse(localStorage.getItem("snapnest-images")) || [];
  savedImages.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "User Upload";
    gallery.prepend(img);
  });
});

// Lightbox Viewer
gallery.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    lightboxImg.src = e.target.src;
    lightbox.style.display = "flex";
  }
});

lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Search Functionality
search.addEventListener("input", () => {
  const query = search.value.toLowerCase();
  const images = gallery.getElementsByTagName("img");
  let matchFound = false;

  Array.from(images).forEach(img => {
    const altText = img.alt.toLowerCase();
    if (altText.includes(query)) {
      img.style.display = "";
      matchFound = true;
    } else {
      img.style.display = "none";
    }
  });

  if (!matchFound && query !== "") {
    showAlert(" No images found");
  }
});
