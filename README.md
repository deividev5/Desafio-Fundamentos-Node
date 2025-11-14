

# Desafio Fundamentos Node

Este projeto é uma **API RESTful desenvolvida em Node.js**, sem frameworks, para gerenciamento de tarefas (*tasks*).  
Foi criado como parte de um desafio de fundamentos de Node.js, com foco em manipulação de arquivos, rotas, middlewares e persistência de dados utilizando um arquivo JSON como banco de dados.

---

## Índice

- [Funcionalidades](#funcionalidades)  
- [Estrutura do Projeto](#estrutura-do-projeto)  
- [Instalação](#instalacao)  
- [Como Usar](#como-usar)  
- [Rotas da API](#rotas-da-api)  
- [Importação de Dados via CSV](#importacao-de-dados-via-csv)  
- [Requisitos](#requisitos)  
- [Observações](#Observacoes)  
- [Licença](#licenca)  

---

## Funcionalidades

- **CRUD de tarefas**: Criação, listagem, atualização, deleção e alteração de status de tarefas.  
- **Busca por título ou descrição**: Filtro de tarefas por termo de busca.  
- **Persistência em arquivo**: Dados armazenados em `db.json`.  
- **Importação de tarefas via CSV**: Automatize a criação de tarefas a partir de um arquivo CSV.  
- **Middlewares customizados**: Manipulação de JSON e extração de parâmetros de rota/query.  
- **Rotas dinâmicas**: Suporte a parâmetros e query strings.

---

## Estrutura do Projeto

```

db.json            # Banco de dados local (persistência das tarefas)
routes.js          # Definição das rotas e handlers da API
database.js        # Classe responsável pela manipulação dos dados
server.js          # Inicialização do servidor HTTP
middleware/json.js # Middleware para parsing de JSON
src/utils/         # Utilitários para rotas e query params
import-csv.js      # Script para importar tarefas de um arquivo CSV
data.csv           # Exemplo de arquivo CSV para importação

````

---

## Instalação

1. Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_PROJETO>
````

2. Instale as dependências:

```bash
npm install
```

---

## Como Usar

### Iniciar o servidor

```bash
npm start
```

O servidor estará disponível em [http://localhost:3333](http://localhost:3333).

### Importar tarefas do CSV

```bash
npm run import
```

> Certifique-se de que o arquivo `data.csv` esteja no diretório correto antes de importar.

---

## Rotas da API

### 1. Listar tarefas

```
GET /tasks
```

* **Query Params**: `search` (opcional, busca por título ou descrição)
* **Exemplo**: `/tasks?search=prova`

### 2. Criar tarefa

```
POST /tasks
```

* **Body**:

```json
{
  "title": "Nome da tarefa",
  "description": "Descrição da tarefa"
}
```

### 3. Atualizar tarefa

```
PUT /tasks/:id
```

* **Body**:

```json
{
  "title": "Novo título",
  "description": "Nova descrição"
}
```

### 4. Deletar tarefa

```
DELETE /tasks/:id
```

### 5. Alterar status da tarefa

```
PATCH /tasks/:id/completea
```

* Alterna o campo `completed_at` entre "Completa" e "Não completa".

> ⚠️ Atenção: a rota é `/tasks/:id/completea` (com "a" no final).

---

## Importação de Dados via CSV

* O arquivo `data.csv` deve conter as tarefas no formato correto.
* Execute `npm run import` para importar as tarefas para o banco de dados `db.json`.

---

## Requisitos

* Node.js v16+ (modo ES Modules)
* npm

---

## Observações

* O projeto **não utiliza frameworks** como Express, para reforçar o aprendizado dos fundamentos do Node.js.
* O banco de dados é um arquivo JSON simples, não sendo recomendado para produção.

---

## Licença

Este projeto está licenciado sob a licença **ISC**. Consulte o arquivo `package.json` para mais detalhes.

**Desenvolvido para fins educacionais.**



