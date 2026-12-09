var certificates = [
    { title: "MSBTE State Level Paper Presentation - First Prize", image: "msc.jpg" },
    { title: "VIT Pune Hackathon", image: "VIT.png" },
    { title: "Thermax B&W Energy Solutions - ASP.NET Internship", image: "th.jpg" },
    { title: "Corizo EdTech - Flutter Internship", image: "corizo.jpg" }
];

function main() {
    var wall = document.getElementById("gallery-wall");

    for (var i = 0; i < certificates.length; i++) {
        var frame = document.createElement("div");
        frame.className = "painting-frame";

        var img = document.createElement("img");
        img.src = certificates[i].image;
        img.alt = certificates[i].title;
        img.loading = "lazy";
        img.decoding = "async";
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", "View " + certificates[i].title + " certificate");

        var plaque = document.createElement("div");
        plaque.className = "plaque";
        plaque.textContent = certificates[i].title;

        frame.appendChild(img);
        frame.appendChild(plaque);

        wall.appendChild(frame);
    }
}
function setupImageZoom() {
    var modal = document.getElementById("image-modal");
    var modalImg = document.getElementById("zoomed-image");
    var closeBtn = document.getElementsByClassName("close-modal")[0];

    // Find all images inside your cards
    var images = document.querySelectorAll(".painting-frame img");

    // Add click event to each image
    for (var i = 0; i < images.length; i++) {
        images[i].style.cursor = "pointer"; // Changes mouse to a pointer
        images[i].alt = certificates[i].title;
        images[i].onclick = function() {
            modal.style.display = "block";
            modal.setAttribute("aria-hidden", "false");
            modalImg.src = this.src; // Puts the clicked image into the modal
            modalImg.alt = this.alt;
            closeBtn.focus();
        }
        images[i].onkeydown = function(event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                this.click();
            }
        };
    }

    // Close the modal when clicking the 'X'
    closeBtn.onclick = function() {
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
        var activeImage = Array.from(images).find(image => image.src === modalImg.src);
        if (activeImage) activeImage.focus();
    }

    // Close the modal if you click anywhere outside the image
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
            modal.setAttribute("aria-hidden", "true");
        }
    }

    document.onkeydown = function(event) {
        if (event.key === "Escape") {
            if (modal.getAttribute("aria-hidden") === "false") {
                var activeImage = Array.from(images).find(image => image.src === modalImg.src);
                if (activeImage) activeImage.focus();
            }
            modal.style.display = "none";
            modal.setAttribute("aria-hidden", "true");
        }
    }
}

main();
setupImageZoom();
