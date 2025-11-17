//Função para enviar os dados POST - CREATE
function enviarDados() {
    //Obter os valores dos campos informados pelo usuário
    var card = document.getElementById('card').value
    var gerente = document.getElementById('gerente').value
    var dataAB = document.getElementById('dataAB').value
    var uat = document.getElementById('uat').value
    var servico = document.getElementById('servico').value
    var capacidade = document.getElementById('capacidade').value
    var local = document.getElementById('local').value
    var parceiro1 = document.getElementById('parceiro1').value
    var parceiro2 = document.getElementById('parceiro2').value
    var parceiro3 = document.getElementById('parceiro3').value

    
 
    //Enviar um função que puxa o valor de uma API - FETCH
    fetch('http://localhost:3000/pessoas', {
        method: 'POST', //Metodo POST HTTP
        headers: {
            'Content-Type': 'application/json' //Tipo de conteudo enviado JSON
        },
        body: JSON.stringify({card: card, gerente: gerente, dataAB: dataAB, uat: uat, servico: servico, capacidade: capacidade, 
            local: local, parceiro1: parceiro1, parceiro2: parceiro2, parceiro3: parceiro3}) //Dados a serem enviados e convertidos
    })
    .then(resposta => resposta.JSON) //Converte a resposta para JSON
}
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se o usuário já tem preferência salva
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = '🌞';
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    toggleBtn.textContent = isDark ? '🌞' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});