
const btnBuscar = document.getElementById('btn-buscar');
const campoBusca = document.getElementById('campo-busca');
const card = document.getElementById('pokemon-card');
const erro = document.getElementById('mensagem-erro');

const nomeTxt = document.getElementById('poke-nome');
const imagemImg = document.getElementById('poke-img');
const id = document.getElementById('poke-id');
const tipoTxt = document.getElementById('poke-tipo');

async function buscarPokemon() {
    const termoBusca = campoBusca.value.toLowerCase();

    if (!termoBusca) return;

    try {
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${termoBusca}`);
        
        if (!resposta.ok) throw new Error("Pokémon não existe");
        const dados = await resposta.json();
        
        id.innerText = dados.id;
        nomeTxt.innerText = dados.name;
        imagemImg.src = dados.sprites.other['official-artwork'].front_default;
        const tipos = dados.types.map(t => t.type.name).join('/');
        tipoTxt.innerText = `${tipos}`;

        card.style.display = 'inline-block';
        erro.style.display = 'none';

    } catch (e) {
        nomeTxt.style.display = 'none';
        tipoTxt.style.display = 'none';
        card.style.display = 'none';
        erro.style.display = 'block';
    }
}
btnBuscar.addEventListener('click', buscarPokemon);