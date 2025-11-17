const API_URL = 'http://localhost:3000/pessoas';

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

function carregarCards() {
    const container = document.getElementById('cards-container');
    container.innerHTML = '<p>Carregando cards...</p>';

    fetch(API_URL)
        .then(res => res.json())
        .then(dados => {
            container.innerHTML = '';
            if (!dados || dados.length === 0) {
                container.innerHTML = '<p>Nenhum card encontrado.</p>';
                return;
            }

            const table = document.createElement('table');
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>Card</th>
                        <th>Gerente</th>
                        <th>Capacidade</th>
                        <th>Local</th>
                        <th>Ação</th>
                    </tr>
                </thead>
                <tbody>
                    ${dados.map(p => `
                        <tr id="row-${p.id}">
                            <td>${p.card ?? '—'}</td>
                            <td>${p.gerente ?? '—'}</td>
                            <td>${p.capacidade ?? '—'}</td>
                            <td>${p.local ?? '—'}</td>
                            <td><button data-id="${p.id}" class="btn-excluir">Enviar</button></td>
                        </tr>
                    `).join('')}
                </tbody>
            `;
            container.appendChild(table);

            // Adiciona eventos aos botões
            document.querySelectorAll('.btn-excluir').forEach(btn => {
                btn.addEventListener('click', () => excluirCard(btn.getAttribute('data-id')));
            });
        })
        .catch(err => {
            console.error(err);
            container.innerHTML = '<p>Erro ao carregar cards.</p>';
        });
}

function excluirCard(id) {
    if (!confirm('Tem certeza que deseja excluir este card?')) return;

    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(res => {
            if (res.ok) {
                // Remove a linha da tabela
                const row = document.getElementById(`row-${id}`);
                if (row) row.remove();
                alert('Card excluído com sucesso!');
            } else {
                alert('Erro ao excluir card. Verifique se o ID existe.');
            }
        })
        .catch(err => {
            console.error(err);
            alert('Erro ao excluir card. Veja o console para detalhes.');
        });
}

// Carrega os cards ao abrir a página
window.addEventListener('DOMContentLoaded', carregarCards);
