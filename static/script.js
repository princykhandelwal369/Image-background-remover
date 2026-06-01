const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");

const originalImage = document.getElementById("originalImage");
const resultImage = document.getElementById("resultImage");

const spinner = document.getElementById("spinner");
const downloadBtn = document.getElementById("downloadBtn");

let resultBlob = null;

// Open file picker
dropArea.addEventListener("click", () => {
    fileInput.click();
});

// File selected
fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        processImage(file);
    }
});

// Drag events
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if (file) {
        processImage(file);
    }
});

async function processImage(file) {

    const validTypes = [
        "image/png",
        "image/jpeg",
        "image/webp"
    ];

    if (!validTypes.includes(file.type)) {
        alert("Invalid file type.");
        return;
    }

    originalImage.src = URL.createObjectURL(file);

    spinner.classList.remove("hidden");
    downloadBtn.classList.add("hidden");

    const formData = new FormData();
    formData.append("image", file);

    try {

        const response = await fetch("/remove-bg", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error);
        }

        resultBlob = await response.blob();

        const imageURL = URL.createObjectURL(resultBlob);

        resultImage.src = imageURL;

        downloadBtn.classList.remove("hidden");

    } catch (error) {

        alert(error.message);

    } finally {

        spinner.classList.add("hidden");
    }
}

// Download image
downloadBtn.addEventListener("click", () => {

    if (!resultBlob) return;

    const url = URL.createObjectURL(resultBlob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "background_removed.png";

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
});