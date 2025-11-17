fetch('http://localhost:3000/pessoas')
    .then(resposta => resposta.json())
    .then(dados => {
        const tabelaCorpo = document.getElementById('tabela-corpo')
        tabelaCorpo.innerHTML = dados.map(pessoa => `
<tr>
<td>${pessoa.card}</td>
<td>${pessoa.gerente}</td>
<td>${pessoa.dataAB}</td>
<td>${pessoa.uat}</td>
<td>${pessoa.servico}</td>
<td>${pessoa.capacidade}</td>
<td>${pessoa.local}</td>
<td>${pessoa.parceiro1}</td>
<td>${pessoa.parceiro2}</td>
<td>${pessoa.parceiro3}</td>
</tr>
        `).join('')
    })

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