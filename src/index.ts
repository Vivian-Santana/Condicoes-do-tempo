const form = document.querySelector('#form-de-busca> form');
const input: HTMLInputElement | null = document.querySelector('#input-localizacao');

const sectionTempoInfo = document.querySelector("#tempo-info");
const API_KEY = ``; //coloque aqui sua chave da API open weather

form?.addEventListener('submit', async (event) =>{
    event.preventDefault() //impede o form de recarregar a pag

    if(!input || !sectionTempoInfo) return; // se não achar o input ou a sectionTempoInfo, não executa o restante do código

    const localizacao = input.value;

    if(localizacao.length < 3){
        alert('O local precisa ter pelo menos três letras.');
        return;
    }

    try{
        const resposta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${localizacao}&appid=${API_KEY}&units=metric`)
    const dados = await resposta.json(); // transforma resposta em json

    const infos = {
        temperatura: `${Math.round(dados.main.temp)} °C`,
        local: dados.name,
        icone: `https://openweathermap.org/img/wn/${dados.weather [0].icon}@2x.png`
    };

    sectionTempoInfo.innerHTML = 
    `
        <div class="tempo-dados">
            <h2>${infos.local}</h2>
            <span>${infos.temperatura}</span>
        </div>
    
        <div class="icone">
            <img src="${infos.icone}" alt="ícone do clima">
        </div>
    `;
    } catch(erro){
        alert('Erro ao acessar dados da API open weather.');
        console.log('Erro ao acessar dados da API open weather.')
    }
});
