// ============================= Task 1  ============================
const toggleBtn = document.querySelector("#mode-icon");
const themeBox = document.querySelector("#one-content");

let isDarkTheme = true;

toggleBtn.addEventListener("click", function() {
  if (isDarkTheme) {
    themeBox.classList.remove("dark-theme");
    themeBox.classList.add("light-theme");
    toggleBtn.innerHTML = '<img src="./assets/images/icons/moon.svg" alt="theme-icon">';
  } else {
    themeBox.classList.remove("light-theme");
    themeBox.classList.add("dark-theme");
    toggleBtn.innerHTML = '<img src="./assets/images/icons/sun.svg" alt="theme-icon">';
  }
  isDarkTheme = !isDarkTheme;
});
// ============================= Task 2 ============================

function changeThemeColor(color) {
  const box = document.querySelector("#task-theme");
  box.style.color = color;
}
// ============================== Task 3 ============================
const textarea = document.querySelector("#textarea");
const colorInput = document.querySelector("#colorInput");

function handleBold() {
  textarea.style.fontWeight = textarea.style.fontWeight === "bold" ? "normal" : "bold";
}

function handleItalic() {
  textarea.style.fontStyle = textarea.style.fontStyle === "italic" ? "normal" : "italic";
}

function handleColorChange() {
  textarea.style.color = colorInput.value;
}

function increaseFontSize() {
  let size = parseInt(getComputedStyle(textarea).fontSize) || 16;
  textarea.style.fontSize = size + 2 + "px";
}

function decreaseFontSize() {
  let size = parseInt(getComputedStyle(textarea).fontSize) || 16;
  textarea.style.fontSize = size - 2 + "px";
}

function alignText(direction) {
  textarea.style.textAlign = direction;
}

function undoChange() {
  textarea.value = "";
  textarea.removeAttribute("style");
}




// ============================== Task 4 ============================
const headers = document.querySelectorAll(".accordion-header");

headers.forEach((header) => {
  header.addEventListener("click", () => {
    const openContent = document.querySelector(".accordion-info.show");
    const openHeader = document.querySelector(".accordion-header.active");

    if (openContent && openContent !== header.nextElementSibling) {
      openContent.classList.remove("show");
      openContent.style.display = "none";
      openHeader.classList.remove("active");
      openHeader
        .querySelector(".icon")
        .classList.replace("fa-angle-down", "fa-angle-down");
    }

    const content = header.nextElementSibling;
    const icon = header.querySelector(".icon");
    if (content.classList.contains("show")) {
      content.classList.remove("show");
      content.style.display = "none";
      header.classList.remove("active");
      icon.classList.replace("fa-angle-up", "fa-angle-down");
    } else {
      content.classList.add("show");
      content.style.display = "block";
      header.classList.add("active");
      icon.classList.replace("fa-angle-down", "fa-angle-up");
    }
  });
});


// ============================== Task 5 ============================

const mainImage = document.querySelector("#main-image");

function showImage(el) {
  mainImage.src = el.getAttribute("src");
  mainImage.alt = el.getAttribute("alt");
}