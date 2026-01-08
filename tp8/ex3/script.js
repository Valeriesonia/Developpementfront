const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

const img = new Image();
img.src = "gouttes.png";

let animations = []; // gouttes actives

// -------- Au clic : créer une nouvelle animation --------
canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    animations.push({
        frame: 0,
        x: x,
        y: y
    });
});

// ---------------------- Écran principal ----------------------
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Parcourir toutes les gouttes actives
    animations.forEach((drop, index) => {
        const f = drop.frame;
        const info = infoSprite[f];  // depuis infoSprite.js

        // Dessiner la bonne frame
        ctx.drawImage(
            img,
            info.x, info.y, info.w, info.h,                // zone dans le sprite
            drop.x - info.w / 2, drop.y - info.h / 2,      // centrer sur clic
            info.w, info.h
        );

        drop.frame++;

        // Si l’animation est finie → retirer la goutte
        if (drop.frame > 12) {
            animations.splice(index, 1);
        }
    });

    requestAnimationFrame(draw);
}

img.onload = draw;
