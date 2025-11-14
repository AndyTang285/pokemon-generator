const randomBtn = document.querySelector("#randomBtn");
const pokeName = document.querySelector("#pokeName");
const pokeImg = document.querySelector("#pokeImg");

randomBtn.addEventListener("click", async () => {
    const id = Math.floor(Math.random() * 151) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();

    pokeName.textContent = data.name.toUpperCase();
    pokeImg.src = data.sprites.front_default;
});