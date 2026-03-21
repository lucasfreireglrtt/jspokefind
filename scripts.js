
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

        card.classList.remove('hidden');      
        nomeTxt.parentElement.classList.remove('hidden'); 
        tipoTxt.parentElement.classList.remove('hidden'); 
        erro.classList.add('hidden');         
        
    } catch (e) {
        card.classList.add('hidden');         
        nomeTxt.parentElement.classList.add('hidden'); 
        tipoTxt.parentElement.classList.add('hidden'); 
        erro.classList.remove('hidden');
    }
}
btnBuscar.addEventListener('click', buscarPokemon);
campoBusca.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        buscarPokemon();
    };
});