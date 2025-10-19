# 🎬 NG Films - Catálogo de Filmes

Este é um projeto **Fullstack de E-commerce de Filmes**, com **Frontend em Angular** e **Backend em Node.js + SQLite**.  
Permite visualizar um catálogo de filmes, adicionar ao carrinho, realizar compras e, caso o usuário seja **admin**, cadastrar, editar e remover filmes.

---

## 🚀 Funcionalidades

### 👤 Autenticação
- Login e cadastro de usuários
- Diferenciação entre **usuário comum** e **admin**
- Para testes com usuário admin, usar as seguintes credenciais:
- email: admin@films.local
- senha: admin123

### 🎞️ Catálogo de Filmes
- Listagem de filmes com título, descrição, preço, imagem e data de criação
- Cards responsivos e organizados com altura fixa
- Botão **Adicionar ao carrinho** sempre alinhado ao rodapé

### 🛒 Carrinho
- Adição e remoção de itens
- Cálculo automático de total e quantidade
- Botão **Fechar compra** que limpa o carrinho e mostra mensagem de sucesso (PT/EN)

### 🔧 Administração (somente admin)
- Criar novo filme
- Editar filme existente
- Remover filme do catálogo

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Angular 17 + TailwindCSS + ngx-translate
- **Backend**: Node.js + Express + SQLite3
- **Autenticação**: JWT


---

## 📂 Estrutura do Projeto

```
/backend   -> API Node.js (Express + SQLite)
/frontend  -> Aplicação Angular
```

---

## ▶️ Como Rodar o Projeto

### 1) Clone o repositório
```bash
git clone https://github.com/rebeccazamagnas/ecommerceangular.git
cd ecommerceangular
```

### 2) Rodando o Backend
```bash
cd backend
npm install
npm run dev
```
- A API estará disponível em `http://localhost:3000`

### 3) Rodando o Frontend
```bash
cd frontend
npm install
npm start
```
- A aplicação estará disponível em `http://localhost:4200`

---

## 👩‍💻 Usuários e Perfis

- Usuário **admin** pode criar, editar e remover filmes. Para admin usar as seguintes credenciais:
- email: admin@films.local
- senha: admin123
- Usuário comum pode apenas visualizar catálogo e comprar


## 📜 Licença

Este projeto é de uso livre para estudos, melhorias e adaptações.  

