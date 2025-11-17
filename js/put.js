function buscarDados() {
    var card = document.getElementById('identificador').value
 
    fetch(`http://localhost:3000/pessoas`, {
        method: 'GET'
    })
    .then(response => response.json())
    .then(dados => {
        var pessoaEncontrada = dados.find(pessoa => pessoa.card == card)
 
        if(pessoaEncontrada) {
            document.getElementById('identificador').value = pessoaEncontrada.card
            document.getElementById('gerenteAtualizar').value = pessoaEncontrada.gerente
            document.getElementById('dataABAtualizar').value = pessoaEncontrada.dataAB
            document.getElementById('uatAtualizar').value = pessoaEncontrada.uat
            document.getElementById('servicoAtualizar').value = pessoaEncontrada.servico
            document.getElementById('capacidadeAtualizar').value = pessoaEncontrada.capacidade
            document.getElementById('localAtualizar').value = pessoaEncontrada.local
            document.getElementById('parceiro1Atualizar').value = pessoaEncontrada.parceiro1
            document.getElementById('parceiro2Atualizar').value = pessoaEncontrada.parceiro2
            document.getElementById('parceiro3Atualizar').value = pessoaEncontrada.parceiro3
        } else {
            alert('Pessoa não encontrada!');
        }
    })
}
 
function atualizarDados() {
    const card = document.getElementById('identificador').value;

    // 1️⃣ Buscar a pessoa pelo card
    fetch('http://localhost:3000/pessoas')
        .then(res => res.json())
        .then(dados => {
            const pessoa = dados.find(p => p.card == card);
            if (!pessoa) {
                alert('Pessoa não encontrada!');
                return;
            }

            // 2️⃣ Usar o ID interno do JSON Server para atualizar
            fetch(`http://localhost:3000/pessoas/${pessoa.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    card: card,
                    gerente: document.getElementById('gerenteAtualizar').value,
                    dataAB: document.getElementById('dataABAtualizar').value,
                    uat: document.getElementById('uatAtualizar').value,
                    servico: document.getElementById('servicoAtualizar').value,
                    capacidade: document.getElementById('capacidadeAtualizar').value,
                    local: document.getElementById('localAtualizar').value,
                    parceiro1: document.getElementById('parceiro1Atualizar').value,
                    parceiro2: document.getElementById('parceiro2Atualizar').value,
                    parceiro3: document.getElementById('parceiro3Atualizar').value
                })
            })
            .then(res => res.json())
            .then(data => console.log('Atualizado:', data));
        });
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