document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('#concessoes-table tbody');
    const statsContainer = {
        alunos: document.getElementById('count-alunos'),
        bolsas: document.getElementById('count-bolsas'),
        auxilios: document.getElementById('count-auxilios')
    };

    function updateStats() {
        fetch('/api/stats/')
            .then(res => res.json())
            .then(data => {
                if (statsContainer.alunos) statsContainer.alunos.textContent = data.alunos;
                if (statsContainer.bolsas) statsContainer.bolsas.textContent = data.bolsas;
                if (statsContainer.auxilios) statsContainer.auxilios.textContent = data.auxilios;
            });
    }

    function loadConcessoes() {
        if (!tableBody) return;
        fetch('/api/concessoes')
            .then(response => response.json())
            .then(data => {
                tableBody.innerHTML = '';
                data.forEach(concessao => {
                    const tr = document.createElement('tr');
                    const statusClass = `status-${concessao.status}`;
                    tr.innerHTML = `
                        <td>${concessao.aluno.nome_completo}</td>
                        <td>${concessao.tipo_auxilio.nome}</td>
                        <td>R$ ${concessao.tipo_auxilio.valor_padrao.toFixed(2)}</td>
                        <td>${concessao.data_inicio} até ${concessao.data_fim}</td>
                        <td><span class="status-badge ${statusClass}">${concessao.status}</span></td>
                        <td>
                            <select class="status-select" data-id="${concessao.id}">
                                <option value="ativo" ${concessao.status === 'ativo' ? 'selected' : ''}>Ativar</option>
                                <option value="cancelado" ${concessao.status === 'cancelado' ? 'selected' : ''}>Cancelar</option>
                                <option value="suspenso" ${concessao.status === 'suspenso' ? 'selected' : ''}>Suspender</option>
                                <option value="finalizado" ${concessao.status === 'finalizado' ? 'selected' : ''}>Finalizar</option>
                            </select>
                        </td>
                    `;
                    tableBody.appendChild(tr);
                });

                document.querySelectorAll('.status-select').forEach(select => {
                    select.addEventListener('change', (e) => {
                        const id = e.target.dataset.id;
                        const newStatus = e.target.value;
                        fetch(`/api/concessao/${id}/update/`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-CSRFToken': getCookie('csrftoken')
                            },
                            body: JSON.stringify({ status: newStatus })
                        }).then(() => {
                            loadConcessoes();
                            updateStats();
                        });
                    });
                });
            });
    }

    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }

    document.getElementById('btn-add-aluno')?.addEventListener('click', () => {
        window.location.href = '/admin/core/aluno/add/';
    });

    document.getElementById('btn-add-concessao')?.addEventListener('click', () => {
        window.location.href = '/admin/core/concessao/add/';
    });

    loadConcessoes();
    updateStats();
});
