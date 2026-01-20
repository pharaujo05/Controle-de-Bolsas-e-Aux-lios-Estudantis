# Sistema de Controle de Bolsas e Auxílios Estudantis

Este é um sistema web desenvolvido em Django para gerenciar a concessão de bolsas e auxílios financeiros para estudantes. O sistema permite o acompanhamento de alunos, tipos de assistência e o status das concessões vigentes.

## 🚀 Funcionalidades

- **Painel de Controle (Dashboard):** Visualização rápida de estatísticas (alunos ativos, bolsas vigentes, auxílios cadastrados).
- **Gestão de Alunos:** Cadastro simplificado de estudantes com informações socioeconômicas.
- **Controle de Concessões:** Registro de benefícios vinculados aos alunos, com suporte a valores personalizados e períodos de vigência.
- **Status Dinâmico:** Atualização em tempo real do status da bolsa (Ativo, Cancelado, Suspenso ou Finalizado).
- **Design Moderno:** Interface profissional construída com **Tailwind CSS**.

## 🛠️ Tecnologias Utilizadas

- **Backend:** Python / Django 5.x
- **API:** Django Ninja (REST API veloz e tipada)
- **Frontend:** HTML5 / JavaScript Vanilla / Tailwind CSS
- **Banco de Dados:** SQLite (default)

## 📊 Modelo de Dados (Diagrama ER)

```mermaid
erDiagram
    ALUNO {
        int id
        string nome_completo
        string matricula
        string cpf
        string curso
        decimal renda_familiar
    }
    TIPO_AUXILIO {
        int id
        string nome
        decimal valor_padrao
        string descricao
    }
    CONCESSAO {
        int id
        int aluno_id
        int tipo_auxilio_id
        decimal valor
        date data_inicio
        date data_fim
        string status
    }

    ALUNO ||--o{ CONCESSAO : recebe
    TIPO_AUXILIO ||--o{ CONCESSAO : define
```

## 🔑 Credenciais de Acesso

- **Usuário:** `admin`
- **Senha:** `admin123`

## 📖 Como usar

1.  **Acessar o Painel:** Faça login com as credenciais acima.
2.  **Cadastrar Aluno:** Clique no botão "Cadastrar Aluno" no dashboard e preencha os dados no formulário modal.
3.  **Realizar Concessão:** Clique em "Nova Concessão", selecione o aluno, o tipo de benefício e defina o valor e as datas.
4.  **Gerenciar Status:** Na tabela principal, utilize o menu de seleção na coluna "Ações" para alterar o status de um benefício instantaneamente.

---
Desenvolvido como uma solução robusta para gestão de assistência estudantil.
