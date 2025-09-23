// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

const agregarAmigo = () => {
    const nombreAmigo = document.getElementById('amigo').value;
    if (nombreAmigo=='') {
        alert("Por favor, inserte un nombre.");
        return;
    }
    amigos.push(nombreAmigo);
    alert(`El amigo ${nombreAmigo} fue agregado con éxito!`);
    document.getElementById('amigo').value = '';
    listarAmigos();
};

const listarAmigos = () => {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    amigos.map(amigo => {
        const liAmigo = document.createElement("li");
        
        liAmigo.textContent = amigo;
        
        lista.appendChild(liAmigo);
    });
}

const sortearAmigo = () => {
    if(amigos == '') {
        alert("No hay amigos para sortear.");
        return;
    }
    let numeroSorteado = Math.floor(Math.random() * amigos.length);
    alert(`El amigo secreto es: ${amigos[numeroSorteado]}`);
    const listaSorteados = document.getElementById('resultado');
    listaSorteados.innerHTML = '';
    const liSorteo = document.createElement("li");
    liSorteo.textContent = amigos[numeroSorteado];
    listaSorteados.appendChild(liSorteo);
    
};