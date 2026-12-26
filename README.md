# 🐾 Agendamento Pet Shop

Sistema web responsivo para gerenciamento de agendamentos de um Pet Shop.

Projeto desenvolvido para praticar **React.js e Spring Boot**, com um frontend que consome uma API REST, tendo como referência o desafio de Agendamento de Pet Shop da Rocketseat.

## 🚀 Funcionalidades

* Visualização dos agendamentos por período:

  * 🌅 Manhã
  * ☀️ Tarde
  * 🌙 Noite
* Seleção de data
* Criação de novos agendamentos
* Remoção de agendamentos
* Validação de informações
* Organização dos horários
* Interface responsiva para desktop e mobile

## 🛠️ Tecnologias

**Frontend**

* JavaScript
* React.js
* Vite
* HTML5 e CSS3

**Backend**

* Java 25
* Spring Boot 4
* Spring Data JPA
* Banco de dados H2
* Swagger/OpenAPI (springdoc)

## 📚 Conceitos praticados

* Componentização
* Props
* `useState` e `useEffect`
* Consumo de API com `fetch`
* API REST e CORS
* Persistência com JPA
* Eventos
* Formulários
* Renderização de listas
* `.map()` e `.filter()`
* Condicionais
* Manipulação de estado
* Validação de dados
* Responsividade
* Organização de componentes

## 📂 Estrutura

```text
pet-shop-todo/
├── pet-shop-frontend/          # React + Vite
│   └── src/
│       ├── components/
│       │   ├── appointment/
│       │   ├── DateSelector/
│       │   ├── header/
│       │   ├── NewAppointment/
│       │   ├── NewAppointmentButton/
│       │   └── Schedule/
│       ├── App.jsx
│       └── main.jsx
│
└── pet-shop-backend/           # Java + Spring Boot
    └── src/main/java/br/com/petshop/todo/
        ├── config/             # Configuração do Swagger
        ├── controller/         # Endpoints da API
        ├── model/              # Entidade Appointment
        └── repository/         # Acesso ao banco com JPA
```

## 🔗 API

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/appointments` | Lista todos os agendamentos |
| POST | `/appointments` | Cria um agendamento |
| DELETE | `/appointments/{id}` | Remove um agendamento |

Com o backend rodando, a documentação fica em:

* Swagger UI: http://localhost:8081/swagger-ui.html
* OpenAPI (JSON): http://localhost:8081/v3/api-docs

## ▶️ Como executar

Pré-requisitos: **Java 25** e **Node.js 22.12 ou superior**.

Clone o repositório:

```bash
git clone https://github.com/CaioDalNegro/pet-shop-todo.git
cd pet-shop-todo
```

### Backend

```bash
cd pet-shop-backend
./mvnw spring-boot:run
```

No Windows, use `.\mvnw.cmd spring-boot:run`. A API sobe em http://localhost:8081 e o banco H2 é criado automaticamente em um arquivo local.

### Frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd pet-shop-frontend
npm install
npm run dev
```

Depois, acesse http://localhost:5173.

## 🔄 Próximos passos

* [x] API REST com Spring Boot
* [x] Persistência dos agendamentos com Spring Data JPA
* [x] Documentação com Swagger/OpenAPI
* [ ] PostgreSQL
* [ ] Cadastro de pets, tutores e serviços
* [ ] Login e autenticação com JWT
* [ ] Histórico de atendimentos
* [ ] Dashboard administrativo
* [ ] Notificações
* [ ] Integração com WhatsApp
* [ ] Testes automatizados
* [ ] Deploy

## 🎓 Referência

A ideia inicial do projeto foi baseada no desafio **Agendamento de Pet Shop da Rocketseat**.

A implementação e evolução do projeto fazem parte dos meus estudos em desenvolvimento web.

🔗 [Desafio da Rocketseat](https://app.rocketseat.com.br/projetos/desafio-pratico-agendamento-pet?module_slug=desafio-pratico-agendamento-pet-shop&origin=%2Fprojetos)

## 👨‍💻 Autor

**Caio Santos**

Projeto desenvolvido como parte dos meus estudos e evolução em desenvolvimento web.

🚧 **Projeto em desenvolvimento.**
