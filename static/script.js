document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('#concessoes-table tbody');

    if (tableBody) {
        fetch('/api/concessoes')
            .then(response => response.json())
            .then(data => {
                tableBody.innerHTML = '';
                data.forEach(concessao => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${concessao.id}</td>
                        <td>${concessao.aluno.nome_completo}</td>
                        <td>${concessao.aluno.curso}</td>
                        <td>${concessao.tipo_auxilio.nome}</td>
                        <td>R$ ${concessao.tipo_auxilio.valor_padrao.toFixed(2)}</td>
                        <td>${concessao.data_inicio}</td>
                        <td>${concessao.data_fim}</td>
                        <td>${concessao.ativo ? 'Ativo' : 'Inativo'}</td>
                    `;
                    tableBody.appendChild(tr);
                });
            })
            .catch(error => {
                console.error('Erro ao buscar concessões:', error);
            });
    }
});
