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
    const formAluno = document.getElementById('form-aluno');
    const formConcessao = document.getElementById('form-concessao');
    const modalTitle = document.getElementById('modal-title');

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = "none";
            formAluno.style.display = "none";
            formConcessao.style.display = "none";
        };
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
            formAluno.style.display = "none";
            formConcessao.style.display = "none";
        }
    }

    document.getElementById('btn-add-aluno')?.addEventListener('click', () => {
        modalTitle.textContent = "Cadastrar Novo Aluno";
        formAluno.style.display = "block";
        formConcessao.style.display = "none";
        modal.style.display = "block";
    });

    document.getElementById('btn-add-concessao')?.addEventListener('click', () => {
        modalTitle.textContent = "Nova Concessão de Bolsa/Auxílio";
        formAluno.style.display = "none";
        formConcessao.style.display = "block";
        modal.style.display = "block";
        
        fetch('/api/options/')
            .then(res => res.json())
            .then(data => {
                const selAluno = document.getElementById('concessao-aluno');
                const selAuxilio = document.getElementById('concessao-auxilio');
                selAluno.innerHTML = data.alunos.map(a => `<option value="${a.id}">${a.nome_completo}</option>`).join('');
                selAuxilio.innerHTML = data.auxilios.map(a => `<option value="${a.id}">${a.nome}</option>`).join('');
            });
    });

    formAluno.onsubmit = (e) => {
        e.preventDefault();
        const btn = formAluno.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = 'Salvando...';

        const data = {
            nome: document.getElementById('aluno-nome').value,
            matricula: document.getElementById('aluno-matricula').value,
            cpf: document.getElementById('aluno-cpf').value,
            curso: document.getElementById('aluno-curso').value,
            renda: parseFloat(document.getElementById('aluno-renda').value)
        };
        fetch('/api/aluno/add/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCookie('csrftoken') },
            body: JSON.stringify(data)
        }).then(res => {
            if (res.ok) {
                modal.style.display = "none";
                updateStats();
                formAluno.reset();
                alert('Aluno cadastrado com sucesso!');
            } else {
                alert('Erro ao cadastrar aluno. Verifique os dados (CPF ou Matrícula já podem existir).');
            }
        }).finally(() => {
            btn.disabled = false;
            btn.textContent = 'Salvar Aluno';
        });
    };

    formConcessao.onsubmit = (e) => {
        e.preventDefault();
        const btn = formConcessao.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = 'Salvando...';

        const data = {
            aluno_id: parseInt(document.getElementById('concessao-aluno').value),
            auxilio_id: parseInt(document.getElementById('concessao-auxilio').value),
            data_inicio: document.getElementById('concessao-inicio').value,
            data_fim: document.getElementById('concessao-fim').value
        };
        fetch('/api/concessao/add/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCookie('csrftoken') },
            body: JSON.stringify(data)
        }).then(res => {
            if (res.ok) {
                modal.style.display = "none";
                loadConcessoes();
                updateStats();
                formConcessao.reset();
                alert('Concessão realizada com sucesso!');
            } else {
                alert('Erro ao realizar concessão.');
            }
        }).finally(() => {
            btn.disabled = false;
            btn.textContent = 'Salvar Concessão';
        });
    };

    loadConcessoes();
    updateStats();
});
