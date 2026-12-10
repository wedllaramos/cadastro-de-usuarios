# 👥 Cadastro de Usuários — Full Stack

Acesse o site - https://cadastro-de-usuarios-pearl.vercel.app/

Aplicação Full Stack para gerenciamento de usuários (CRUD), permitindo cadastrar, listar, visualizar avatares gerados dinamicamente e excluir registros de forma simples e responsiva.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)

---

## 🎯 Funcionalidades

- **Cadastro de Usuários:** Formulário para inclusão de novos usuários com nome, idade e e-mail.
- **Listagem em Cards:** Exibição responsiva dos usuários cadastrados em grid adaptável para desktop e mobile.
- **Avatares Dinâmicos:** Geração automática de avatar exclusivo por usuário utilizando a API **DiceBear**.
- **Exclusão em Tempo Real:** Remoção de usuários com atualização imediata da interface e persistência no banco de dados.
- **Navegação SPA:** Transição fluida entre a tela de cadastro (`/`) e a listagem (`/lista-de-usuarios`).

---

## 🛠️ Tecnologias Utilizadas

### Front-end
- **React 19** + **Vite 8**
- **React Router DOM** (gerenciamento de rotas)
- **Styled Components** (estilização componentizada e responsiva)
- **Axios** (consumo da API REST)
- **PropTypes** (validação de propriedades dos componentes)

### Back-end & Banco de Dados
- **Node.js** (API RESTful)
- **Prisma ORM** (modelagem e comunicação com o banco de dados)
- **MongoDB** (banco de dados NoSQL)
- **CORS** (controle de acesso entre front-end e back-end)

---

## 🔌 Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/usuarios` | Cadastra um novo usuário (`name`, `age`, `email`) |
| `GET` | `/usuarios` | Retorna todos os usuários cadastrados |
| `DELETE` | `/usuarios/:id` | Remove um usuário específico pelo `id` |

---

## 📂 Estrutura do Front-end

```text
src/
├── assets/          # Ícones e imagens estáticas
├── components/      # Componentes reutilizáveis (Button, TopBackground)
├── pages/
│   ├── Home/        # Tela de cadastro de usuários
│   └── ListUsers/   # Tela de listagem e exclusão
├── services/        # Configuração do cliente Axios (api.js)
├── styles/          # Estilos globais (GlobalStyles.js)
├── main.jsx         # Ponto de entrada da aplicação
└── routes.jsx       # Definição das rotas
```

## 📸 Preview
<p align="center">
<img width="420px" alt="Tela 1" src="https://github.com/user-attachments/assets/1e6c64fa-2dde-433b-bcf4-6ac1c88fd600" />
<img width="420px" alt="Tela 2" src="https://github.com/user-attachments/assets/c603de45-e9e2-4ca4-aa57-092c8786e2e5" />
</p>
