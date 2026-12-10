const game = document.getElementById("game");
const player = document.getElementById("player");
let timeout;

let playerX = window.innerWidth / 2;

game.addEventListener("touchmove", (event) => {
    // Position der Berührung (des Fingers)
    playerX = event.touches[0].clientX;
    // Mittige Positionerung
    const maxX = game.offsetWidth - player.offsetWidth + 60;
    let x = playerX - player.offsetWidth / 2;

    // Grenzen-Check
    if (x < 0) x = 0;
    if (x > maxX) x = maxX;

    // Aktualisiere Spieler-Position
    player.style.left = x + "px";
});

function spawnItem() {
    let colorPresent = "Violet";
    const item = document.createElement("div");
    item.classList.add("item");
    colorPresent = generateRandomColor();
    item.style.backgroundImage = `url(Images/Presents/${colorPresent}.png)`;
    item.style.left = Math.random() * (game.offsetWidth - 50) + "px";
    item.style.top = "-50px";
    game.appendChild(item);
    moveItem(item);
}

function moveItem(item) {
    let y = -50;

    const interval = setInterval(() => {
        y += 5;
        item.style.top = y + "px";

        const itemRect = item.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        if (
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top
        ) {
            item.remove();
            player.style.backgroundImage = 'url(Images/Wichtel_Happy.png)';
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                player.style.backgroundImage = 'url(Images/Wichtel_Standard.png)';
            }, 500);
            clearInterval(interval);
        }

        if (y > game.offsetHeight) {
            item.remove();
            clearInterval(interval);
        }
    }, 20);
}

const snow = document.getElementById("snow");

for(let i = 0; i < 120; i++){

    const flake = document.createElement("div");

    const size = Math.random() * 4 + 2;

    flake.classList.add("flake");

    flake.style.width = size + "px";
    flake.style.height = size + "px";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.top = Math.random() * -700 + "px";

    flake.style.animationDuration =
        (8 + Math.random() * 10) + "s";

    flake.style.animationDelay =
        (-Math.random() * 20) + "s";

    snow.appendChild(flake);
}

setInterval(spawnItem, 1000);

function generateRandomColor(){
    let colorNumber = Math.random();
    colorNumber *= 13;
    colorNumber = Math.ceil(colorNumber);
    if(colorNumber <= 3){
        return "Violet";
    }
    else if(colorNumber <= 6){
        return "Blue";
    }
    else if(colorNumber <= 9){
        return "Green";
    }
    else if(colorNumber <= 12){
        return "Red";
    }
    else{
        return "Gold";
    }
}