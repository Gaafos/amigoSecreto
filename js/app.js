let listaDeAmigos = []; 

function adicionar(){
    let amigo = document.getElementById('nome-amigo');
    let amigosIncluidos = document.getElementById('lista-amigos');
    

    if(listaDeAmigos.includes(amigo.value)){
        alert('Esse nome já foi adicionado');
    }else if(amigo.value == ''){
        alert('Insira um nome válido');
    }else {
        listaDeAmigos.push(amigo.value);
        amigosIncluidos.textContent = listaDeAmigos.join(', ');
        amigo.value = '';
    }
}

function sortear() {
    if(listaDeAmigos.length < 4){
        alert('Adicione pelo menos 4 pessoas');
        return;
    }else{
        embaralha(listaDeAmigos);
        let sorteio = document.getElementById('lista-sorteio');
        sorteio.innerHTML = '';
        
        for(let i = 0; i < listaDeAmigos.length; i++){
            
            if(i == listaDeAmigos.length -1){
                sorteio.innerHTML = sorteio.innerHTML + listaDeAmigos[i] + ' ---> ' + listaDeAmigos[0] + '<br>';
            }else{
                sorteio.innerHTML = sorteio.innerHTML + listaDeAmigos[i] + ' ---> ' + listaDeAmigos[i+1] + '<br>';
            }
            
        }    
    }

    }


function reiniciar(){
    listaDeAmigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}


function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}