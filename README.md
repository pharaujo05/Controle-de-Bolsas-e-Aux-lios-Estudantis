# 📚 Sistema de Controle de Bolsas e Auxílios Estudantis

Um sistema web completo desenvolvido em **Django** para gerenciar de forma eficiente a concessão de bolsas e auxílios financeiros para estudantes. O sistema permite o acompanhamento centralizado de alunos, tipos de assistência, concessões vigentes e seus respectivos status.

---

## 🎯 Funcionalidades Principais

- **✅ Painel de Controle (Dashboard):** Visualização rápida de estatísticas em tempo real
  - Quantidade de alunos cadastrados
  - Bolsas vigentes
  - Tipos de auxílios disponíveis
  
- **✅ Gestão de Alunos:** Cadastro e gerenciamento de estudantes com:
  - Nome completo, matrícula e CPF
  - Curso de vinculação
  - Renda familiar
  
- **✅ Controle de Auxílios:** Tipos de assistência financeira configuráveis com:
  - Nome do auxílio
  - Valor padrão
  - Descrição detalhada
  
- **✅ Gerenciamento de Concessões:** Registro de benefícios vinculados aos alunos com:
  - Valores personalizados (opcionais)
  - Períodos de vigência (data início e fim)
  - Status dinâmico em tempo real
  
- **✅ Status Dinâmico:** Controle completo de status de concessão
  - Ativo
  - Cancelado
  - Suspenso
  - Finalizado
  
- **✅ Autenticação Segura:** Sistema de login e logout com proteção CSRF

- **✅ Design Moderno e Responsivo:** Interface profissional com **Tailwind CSS**

---

## 🛠️ Tecnologias Utilizadas

| Componente | Tecnologia |
|-----------|-----------|
| **Backend** | Python 3.x + Django 5.2 |
| **API REST** | Django Ninja (tipagem nativa, alta performance) |
| **Frontend** | HTML5 + JavaScript Vanilla + Tailwind CSS |
| **Banco de Dados** | SQLite3 |
| **Autenticação** | Django Authentication |
| **Servidor** | Django Development Server |

---

## 📁 Estrutura do Projeto

```
Controle-de-Bolsas-e-Auxilios-Estudantis/
├── config/                          # Configurações do projeto Django
│   ├── settings.py                 # Configurações principais
│   ├── urls.py                     # Roteamento principal
│   ├── asgi.py                     # ASGI configuration
│   ├── wsgi.py                     # WSGI configuration
│   └── __pycache__/                # Cache Python compilado
│
├── core/                            # Aplicação principal
│   ├── models.py                   # Modelos de banco de dados
│   ├── views.py                    # Views e lógica de apresentação
│   ├── urls.py                     # Roteamento da aplicação
│   ├── api.py                      # API REST com Django Ninja
│   ├── admin.py                    # Configurações do admin
│   ├── apps.py                     # Configuração da app
│   ├── tests.py                    # Testes unitários
│   ├── migrations/                 # Migrações do banco de dados
│   └── __pycache__/                # Cache Python compilado
│
├── templates/                       # Templates HTML
│   ├── base.html                   # Template base (navbar, estrutura)
│   ├── login.html                  # Página de login
│   ├── cadastro.html               # Página de cadastro
│   └── dashboard.html              # Dashboard principal
│
├── static/                         # Arquivos estáticos
│   ├── style.css                   # Estilos personalizados
│   └── script.js                   # Scripts JavaScript
│
├── db.sqlite3                      # Banco de dados SQLite
├── manage.py                       # Utilitário de gerenciamento Django
├── requirements.txt                # Dependências do projeto
├── package.json                    # Metadados do projeto
└── README.md                       # Este arquivo
```

---

## 📊 Modelo de Dados (Diagrama ER)

```mermaid
erDiagram
    ALUNO {
        int id PK
        string nome_completo
        string matricula UK
        string cpf UK
        string curso
        decimal renda_familiar
    }
    
    TIPO_AUXILIO {
        int id PK
        string nome
        decimal valor_padrao
        text descricao
    }
    
    CONCESSAO {
        int id PK
        int aluno_id FK
        int tipo_auxilio_id FK
        decimal valor "nullable"
        date data_inicio
        date data_fim
        string status
    }

    ALUNO ||--o{ CONCESSAO : recebe
    TIPO_AUXILIO ||--o{ CONCESSAO : define
```

### Descrição dos Modelos

#### **Aluno**
Representa os estudantes do sistema
- `id`: Identificador único (PK)
- `nome_completo`: Nome completo do aluno
- `matricula`: Matrícula (única por instituição)
- `cpf`: CPF (único no sistema)
- `curso`: Nome do curso
- `renda_familiar`: Renda familiar do aluno (até 2 casas decimais)

#### **TipoAuxilio**
Define os tipos de auxílios disponíveis
- `id`: Identificador único (PK)
- `nome`: Nome do tipo de auxílio (ex: Bolsa Integral, Auxílio Alimentação)
- `valor_padrao`: Valor padrão para este tipo
- `descricao`: Descrição detalhada

#### **Concessao**
Vincula alunos a auxílios com datas e status
- `id`: Identificador único (PK)
- `aluno_id`: Referência ao aluno (FK)
- `tipo_auxilio_id`: Referência ao tipo de auxílio (FK)
- `valor`: Valor específico (pode ser diferente do padrão)
- `data_inicio`: Data de início do benefício
- `data_fim`: Data de término do benefício
- `status`: Estado da concessão (ativo, cancelado, suspenso, finalizado)

---

## 🔑 Credenciais de Acesso

| Campo | Valor |
|-------|-------|
| **Usuário** | `admin` |
| **Senha** | `admin123` |

---

## 📦 Dependências

```
Django>=5.0
django-ninja>=1.0
```

Instale com:
```bash
pip install -r requirements.txt
```

---

## ⚙️ Configuração e Instalação

### 1. Clonar o repositório
```bash
git clone <url-do-repositorio>
cd Controle-de-Bolsas-e-Auxilios-Estudantis
```

### 2. Criar ambiente virtual (recomendado)
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows
```

### 3. Instalar dependências
```bash
pip install -r requirements.txt
```

### 4. Executar migrações
```bash
python manage.py migrate
```

### 5. Criar superusuário (se necessário)
```bash
python manage.py createsuperuser
```

### 6. Iniciar o servidor
```bash
python manage.py runserver
```

O sistema estará disponível em: **http://localhost:8000**

---

## 📖 Guia de Uso

### 1. **Login**
- Acesse a página inicial
- Faça login com as credenciais fornecidas
- Será redirecionado para o dashboard

### 2. **Visualizar Dashboard**
- Visualize as estatísticas principais (alunos, bolsas ativas, auxílios)
- Acesse as principais funcionalidades pelo painel

### 3. **Cadastrar Aluno**
- Clique no botão "Cadastrar Aluno"
- Preencha o formulário modal com:
  - Nome completo
  - Matrícula
  - CPF
  - Curso
  - Renda familiar
- Confirme o cadastro

### 4. **Criar Concessão**
- Clique em "Nova Concessão"
- Selecione o aluno
- Escolha o tipo de auxílio
- Defina o valor (opcional - usa padrão se não informado)
- Defina data de início e fim
- Confirme

### 5. **Gerenciar Status de Concessão**
- Na tabela de concessões, localize a linha desejada
- Use o menu dropdown na coluna "Ações"
- Selecione o novo status:
  - **Ativo**: Benefício em vigor
  - **Cancelado**: Benefício cancelado
  - **Suspenso**: Benefício temporariamente suspenso
  - **Finalizado**: Benefício finalizado naturalmente
- Alteração acontece em tempo real

### 6. **Logout**
- Clique em "Sair" no canto superior direito
- Será redirecionado para a página de login

---

## 🔌 Endpoints da API REST

A API utiliza **Django Ninja** e segue padrões RESTful. Base URL: `/api/`

### Alunos
- `GET /api/alunos/` - Listar todos os alunos
- `POST /api/alunos/` - Criar novo aluno

### Concessões
- `GET /api/concessoes/` - Listar todas as concessões com detalhes

### Exemplos de Requisição

**Listar alunos:**
```bash
curl -X GET http://localhost:8000/api/alunos/
```

**Criar aluno:**
```bash
curl -X POST http://localhost:8000/api/alunos/ \
  -H "Content-Type: application/json" \
  -d '{
    "nome_completo": "João Silva",
    "matricula": "2024001",
    "cpf": "12345678900",
    "curso": "Engenharia de Software",
    "renda_familiar": 2500.00
  }'
```

---

## 🌐 Rotas Principais

| Rota | Método | Descrição |
|------|--------|-----------|
| `/` | GET | Redireciona para login |
| `/login/` | GET, POST | Página de login |
| `/logout/` | POST | Logout do usuário |
| `/cadastro/` | GET, POST | Registro de novo usuário |
| `/dashboard/` | GET | Painel principal (autenticado) |
| `/api/stats/` | GET | Estatísticas do dashboard |
| `/api/aluno/add/` | POST | Adicionar aluno |
| `/api/concessao/add/` | POST | Adicionar concessão |
| `/api/concessao/<id>/update/` | POST | Atualizar status da concessão |
| `/api/options/` | GET | Obter opções (alunos e auxílios) |
| `/api/alunos/` | GET, POST | API REST de alunos |
| `/api/concessoes/` | GET | API REST de concessões |

---

## 🎨 Frontend

### Arquivos de Template
- **base.html**: Template base com navbar e estrutura
- **login.html**: Interface de autenticação
- **cadastro.html**: Formulário de registro
- **dashboard.html**: Painel principal com tabelas e modais

### Estilos
- **Tailwind CSS**: Framework CSS responsivo
- **style.css**: Estilos personalizados adicionais
- **script.js**: Interatividade e manipulação de DOM

---

## 🔒 Segurança

- ✅ Proteção CSRF em todos os formulários
- ✅ Autenticação obrigatória para views sensíveis
- ✅ Validação de entrada de dados
- ✅ Senhas hasheadas no banco de dados
- ⚠️ **Nota**: Em produção, altere `SECRET_KEY` e configure `DEBUG = False`

---

## 📝 Migrações de Banco de Dados

Migrações aplicadas:
1. `0001_initial.py` - Criação inicial de models
2. `0002_remove_concessao_ativo_concessao_status.py` - Adicionar campo status
3. `0003_concessao_valor.py` - Adicionar campo valor

Para criar novas migrações:
```bash
python manage.py makemigrations
python manage.py migrate
```

---

## 🧪 Testes

Arquivo de testes disponível em `core/tests.py`

Executar testes:
```bash
python manage.py test
```

---

## 🚀 Deployment

### Preparação para Produção
1. Altere `DEBUG = False` em `settings.py`
2. Configure `ALLOWED_HOSTS` com domínios reais
3. Gere nova `SECRET_KEY`
4. Use PostgreSQL em vez de SQLite
5. Configure variáveis de ambiente
6. Execute `collectstatic` para arquivos estáticos

### Deploy em Heroku
```bash
heroku create <nome-app>
git push heroku main
heroku run python manage.py migrate
```

---

## 📧 Suporte e Contribuições

Este projeto foi desenvolvido como solução robusta para gestão de assistência estudantil.

Para dúvidas ou sugestões, favor entrar em contato.

---

## 📄 Licença

Este projeto está disponível sob licença aberta.

---

**Versão:** 1.0.0  
**Última atualização:** Janeiro de 2026  
**Status:** Em desenvolvimento ✓
