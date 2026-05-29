# FocusFlow

Sistema moderno de gerenciamento de tempo e tarefas. Interface elegante com fundo escuro e detalhes em verde neon.

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- Supabase (auth + banco de dados)
- React Router
- Lucide React
- date-fns

---

## Instalação e execução local

### 1. Clone e instale as dependências

```bash
git clone <seu-repositorio>
cd focusflow
npm install
```

### 2. Crie um projeto no Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Clique em **New Project**
3. Escolha um nome e senha para o banco
4. Aguarde o projeto ser criado (~1 min)

### 3. Execute o schema SQL

1. No painel do Supabase, vá em **SQL Editor**
2. Clique em **New query**
3. Cole o conteúdo do arquivo `schema.sql`
4. Clique em **Run**

### 4. Configure as variáveis de ambiente

1. No painel do Supabase, vá em **Settings > API**
2. Copie a **Project URL** e a **anon public key**
3. Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

4. Edite o `.env` com seus valores:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

### 5. Rode o projeto

```bash
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173)

---

## Deploy na Vercel

### 1. Faça o deploy

```bash
npm install -g vercel
vercel
```

Ou conecte seu repositório GitHub diretamente no painel da [Vercel](https://vercel.com).

### 2. Configure as variáveis de ambiente na Vercel

No painel do projeto na Vercel:
1. Vá em **Settings > Environment Variables**
2. Adicione:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Faça um novo deploy

---

## Funcionalidades

- Cadastro e login com email/senha
- Recuperação de senha por e-mail
- Rotas protegidas (sem login, sem acesso)
- Dashboard com estatísticas em tempo real
- Criar, editar, excluir tarefas
- Filtros por status e prioridade
- Busca por texto
- Status: Pendente, Em Andamento, Concluído
- Prioridade: Baixa, Média, Alta
- Categorias e tempo estimado
- Progresso visual geral
- Interface responsiva (mobile, tablet, desktop)

---

## Segurança

Todas as tabelas usam **Row Level Security (RLS)** do Supabase. Cada usuário acessa apenas seus próprios dados, sem possibilidade de acesso cruzado.
