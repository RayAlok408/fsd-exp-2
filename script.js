function countWords() {
    let text = document.getElementById("text").value.trim();
    let words = text === "" ? 0 : text.split(/\s+/).length;
    document.getElementById("count").innerText = words + "/150 Words";
}

function filterProducts() {
    let value = document.getElementById("filter").value;
    let items = document.querySelectorAll(".card");

    items.forEach(item => {
        if (value === "all" || item.classList.contains(value)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

let canvas = document.getElementById("board");
if (canvas) {
    let ctx = canvas.getContext("2d");
    let drawing = false;

    canvas.addEventListener("mousedown", () => drawing = true);
    canvas.addEventListener("mouseup", () => drawing = false);
    canvas.addEventListener("mousemove", draw);

    function draw(e) {
        if (!drawing) return;
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    }
}
