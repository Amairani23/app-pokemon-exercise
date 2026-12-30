
const searchForm = document.getElementById("search-form");
const pokemonName = document.getElementById("pokemon-name");
const randomButton = document.getElementById("random-button");

const pokemonCard = document.getElementById("pokemon-card");
const message = document.getElementById("message");

const detailsButton = document.getElementById("details-button");
const modal = document.getElementById("pokemon-modal");
const closeModal = document.getElementById("close-modal");

let currentPokemon = null;


//Consumo de API
async function getPokemon(param) {
    message.textContent = "Cargando...";
    pokemonCard.hidden = true;

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${param}`
        );

        if (!response.ok) {
            throw new Error("No se pudo obtener el Pokémon");
        }

        const data = await response.json();

        currentPokemon = data;

        showPokemon(data);

        message.textContent = "";
        pokemonName.textContent = "";

    } catch (error) {
        message.textContent = error.message;
        currentPokemon = null;

    } 
}

//Tarjeta
function showPokemon(pokemon) {
    

    document.getElementById("name").textContent =
        pokemon.name;

    const image = document.getElementById("image");

    image.src = pokemon.sprites.other["official-artwork"].front_default;
    image.alt = pokemon.name;
    image.hidden = !image.getAttribute("src");

    document.getElementById("pokemon-id").textContent =
        `ID: ${pokemon.id}`;

    document.getElementById("type").textContent =
        `Tipo: ${pokemon.types.map(item => item.type.name).join(", ")}`;

    document.getElementById("height").textContent =
        `Altura: ${pokemon.height / 10} m`;

    document.getElementById("weight").textContent =
        `Peso: ${pokemon.weight / 10} kg`;

    pokemonCard.hidden = false;
}

//Busqueda por nombre o numero
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = pokemonName.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Ingresa un nombre";
        return;
    }

    getPokemon(name);
});

//Número aleatorio
randomButton.addEventListener("click", () => {
    const randomId = Math.floor(Math.random() * 150) + 1;

    getPokemon(randomId);
});

//Modal para más información
detailsButton.addEventListener("click", () => {
    if (!currentPokemon) return;

    const details = document.getElementById("pokemon-details");

    const abilities = currentPokemon.abilities
        .map(item => item.ability.name)
        .join(", ");

    details.replaceChildren();

    const info = [
        `Habilidades: ${abilities}`,
        `Experiencia base: ${currentPokemon.base_experience}`,
        ...currentPokemon.stats.map(item =>
            `${item.stat.name}: ${item.base_stat}`
        )
    ];

    info.forEach(text => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        details.appendChild(paragraph);
    });

    modal.showModal();
});

//Cerrar modal
closeModal.addEventListener("click", () => {
    modal.close();
});