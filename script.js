document.getElementById("cep").addEventListener("blur",(evento)=>{
    const elemento=evento.target;
    const cepInformado=elemento.value;

    if(!(cepInformado.length ===8 )){
        return;
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response=>response.json())
        .then(data=>{
            if(!data.erro){
                document.getElementById("logradouro").value=data.logradouro;
                document.getElementById("bairro").value=data.bairro;
                document.getElementById("cidade").value=data.localidade;
                document.getElementById("estado").value=data.uf;

                const numero=document.getElementById("numero").value;


                localStorage.setItem("cep",cepInformado);
                localStorage.setItem("logradouro",data.logradouro);
                localStorage.setItem("bairro",data.bairro);
                localStorage.setItem("cidade",data.localidade);
                localStorage.setItem("estado",data.uf);
                localStorage.setItem("numero",numero);


            }else{
                alert("CEP nao encontado")
            }

        })
        .catch(error=>console.error("Erro cep nao econtrado",error))
})

document.addEventListener("DOMContentLoaded",()=>{
    const cepSalvo=localStorage.getItem("cep");
    document.getElementById("cep").value=cepSalvo;

    const logradouroSalvo=localStorage.getItem("logradouro");
    document.getElementById("logradouro").value=logradouroSalvo;
    
    const bairroSalvo=localStorage.getItem("bairro");
    document.getElementById("bairro").value=bairroSalvo;
    
    const cidadeSalvo=localStorage.getItem("cidade");
    document.getElementById("cidade").value=cidadeSalvo;

    const estadoSalvo=localStorage.getItem("estado");
    document.getElementById("estado").value=estadoSalvo;

    const numeroSalvo=localStorage.getItem("numero");
    document.getElementById("numero").value=numeroSalvo;


})
