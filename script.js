const dadosSalvos = localStorage.getItem('cep_endereco');

if(dadosSalvos){
    const endereco = JSON.parse(dadosSalvos);
    document.getElementById('cep').value = endereco.cep;
    document.getElementById('logradouro').value = endereco.logradouro;
    document.getElementById('bairro').value = endereco.bairro;
    document.getElementById('cidade').value = endereco.localidade;
    document.getElementById('estado').value = endereco.uf;
    document.getElementById('numero').value =endereco.numero;
}

document.getElementById('cep').addEventListener('blur', (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;
    
    if(cepInformado.length !== 8){
        return;
    }
    
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data=>{
            if(!data.erro){
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
                
               
                localStorage.setItem('cep_endereco', JSON.stringify(data));
            }else{
                alert('CEP não encontrado!')
            }
        })
        .catch(error=> console.error("Erro ao buscar o CEP: ", error));
});


document.getElementById('numero').addEventListener('blur',(evento) =>{
    const numeroCasa = evento.target.value;

    const dadosSalvos = localStorage.getItem('cep_endereco'); 

    if(dadosSalvos){
        const endereco = JSON.parse(dadosSalvos);

        endereco.numero = numeroCasa;

        localStorage.setItem('cep_endereco', JSON.stringify(endereco))
    }
});