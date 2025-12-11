const fileBox = document.querySelector("div.border-dashed");
const fileInput = document.getElementById("fileInput");

// Click to browse
fileBox.addEventListener("click", () => fileInput.click());

// Drag & Drop
fileBox.addEventListener("dragover", (e) => {
    e.preventDefault();
    fileBox.classList.add("bg-gray-200");
});

fileBox.addEventListener("dragleave", () => {
    fileBox.classList.remove("bg-gray-200");
});

fileBox.addEventListener("drop", (e) => {
    e.preventDefault();
    fileBox.classList.remove("bg-gray-200");

    const file = e.dataTransfer.files[0];
    handleFile(file);
});

// Browse input
fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    handleFile(file);
});

// File handler
function handleFile(file) {
    if (!file) return;

    alert("File uploaded: " + file.name);
}
