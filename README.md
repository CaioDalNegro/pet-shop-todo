# 🐾 Agendamento Petshop

Sistema web responsivo para gerenciamento de agendamentos em um Pet Shop.

Este projeto foi desenvolvido como parte dos meus estudos em **React.js**, utilizando como base e inspiração o desafio de agendamento de Pet Shop proposto pela **Rocketseat**.

A partir do desafio original, estou desenvolvendo a aplicação de forma incremental, utilizando o projeto como oportunidade para praticar **React, JavaScript, componentização, gerenciamento de estado, manipulação de listas e organização de interfaces**.

---

## 📚 Origem do projeto

A ideia inicial deste projeto foi retirada do desafio de **Agendamento de Pet Shop da Rocketseat**, proposto durante a formação.

O desafio original propõe a criação de uma aplicação responsiva onde o usuário pode:

* Visualizar seus agendamentos;
* Organizar os atendimentos por período;
* Criar novos agendamentos;
* Remover agendamentos;
* Selecionar datas;
* Validar informações do formulário;
* Evitar conflitos de horários;
* Trabalhar com uma interface adaptada para desktop e mobile.

**Importante:** este repositório é um projeto de estudos baseado nessa proposta. A implementação, organização do código e evolução da aplicação fazem parte do meu processo de aprendizado.

🔗 Desafio e formação: [Rocketseat](https://app.rocketseat.com.br/projetos/desafio-pratico-agendamento-pet?module_slug=desafio-pratico-agendamento-pet-shop&origin=%2Fprojetos)

---

## 🎯 Objetivo

O principal objetivo deste projeto é praticar desenvolvimento frontend utilizando **React.js**, transformando uma ideia de interface em uma aplicação funcional.

Durante o desenvolvimento, estou buscando compreender não apenas como escrever o código, mas também como estruturar um projeto React, dividir responsabilidades entre componentes e transformar regras de negócio em lógica de programação.

---

## 🚀 Funcionalidades

### 📅 Agenda

* Visualização dos agendamentos;
* Agendamentos organizados por período:

  * 🌅 Manhã;
  * ☀️ Tarde;
  * 🌙 Noite;
* Exibição do horário do atendimento;
* Nome do pet;
* Nome do tutor;
* Serviço agendado;
* Remoção de agendamentos;
* Organização dos horários.

### 📝 Novo agendamento

A aplicação possui uma área para criação de novos atendimentos contendo:

* Nome do tutor;
* Nome do pet;
* Telefone;
* Serviço;
* Data;
* Horário.

Ao finalizar o cadastro, o novo atendimento é adicionado automaticamente à agenda.

### 🗑️ Remoção

É possível remover um agendamento existente diretamente pela interface.

Ao remover um atendimento, a lista é atualizada imediatamente sem a necessidade de recarregar a página.

### 📆 Seleção de data

A agenda trabalha com diferentes datas.

Ao selecionar uma data, são exibidos os agendamentos correspondentes àquele dia.

### ⚠️ Regras de negócio

A aplicação também trabalha com regras para manter a agenda consistente, como:

* Campos obrigatórios;
* Validação dos dados informados;
* Horários dentro dos períodos permitidos;
* Prevenção de conflitos de horário;
* Organização dos agendamentos por horário.

---

## 🛠️ Tecnologias utilizadas

Atualmente, o projeto utiliza:

* **JavaScript**
* **React.js**
* **Vite**
* **HTML5**
* **CSS3**
* **Node.js**
* **NPM**

### Conceitos praticados

Durante o desenvolvimento estou praticando principalmente:

* Componentização;
* Props;
* `useState`;
* Renderização de listas;
* `.map()`;
* `.filter()`;
* Eventos;
* Formulários;
* Validação de dados;
* Condicionais;
* Manipulação de estado;
* Organização de componentes;
* Separação de arquivos;
* CSS por componente;
* Responsividade.

---

## 📂 Estrutura do projeto

A estrutura está sendo organizada de maneira componentizada para facilitar a manutenção e evolução da aplicação.

```text
src/
├── components/
│   ├── header/
│   │   ├── Header.jsx
│   │   └── Header.css
│   │
│   ├── dateSelector/
│   │   ├── DateSelector.jsx
│   │   └── DateSelector.css
│   │
│   └── appointment/
│       ├── AppointmentCard.jsx
│       └── AppointmentCard.css
│
├── App.jsx
├── App.css
└── main.jsx
```

A estrutura pode ser modificada conforme novas funcionalidades forem adicionadas ao projeto.

---

## 🖥️ Interface

A interface foi desenvolvida pensando em uma experiência simples e intuitiva para gerenciamento dos atendimentos.

A aplicação possui:

* Cabeçalho;
* Seleção de data;
* Botão para novo agendamento;
* Seções de horários;
* Cards de agendamentos;
* Ações para gerenciamento dos atendimentos.

---

## 📱 Responsividade

Um dos objetivos do projeto é garantir uma boa experiência tanto em:

* 💻 Desktop;
* 📱 Tablet;
* 📱 Mobile.

A interface está sendo desenvolvida utilizando CSS responsivo para adaptar os componentes aos diferentes tamanhos de tela.

---

## 🔄 Evolução do projeto

Este projeto faz parte do meu processo de aprendizado e está sendo desenvolvido de forma incremental.

### Etapa 1 — Interface

* [x] Criar projeto React com Vite
* [x] Estruturar componentes
* [x] Criar Header
* [x] Criar seletor de data
* [x] Criar cards de agendamento
* [x] Organizar agenda por períodos
* [x] Estilizar interface

### Etapa 2 — Lógica

* [x] Criar lista de agendamentos
* [x] Utilizar `useState`
* [x] Adicionar agendamento
* [x] Remover agendamento
* [x] Filtrar agendamentos
* [x] Organizar horários

### Etapa 3 — Regras de negócio

* [ ] Validação dos campos
* [ ] Prevenção de horários duplicados
* [ ] Validação dos períodos
* [ ] Filtragem por data
* [ ] Mensagens de erro

### Etapa 4 — Backend

Como próximo passo, pretendo transformar a aplicação em um sistema completo utilizando:

* Java;
* Spring Boot;
* Spring Data JPA;
* PostgreSQL;
* API REST.

A ideia é substituir os dados locais/mockados por uma API real.

### Etapa 5 — Funcionalidades futuras

Algumas funcionalidades que podem ser adicionadas:

* [ ] Autenticação de usuários
* [ ] Login e cadastro
* [ ] JWT
* [ ] Cadastro de pets
* [ ] Cadastro de tutores
* [ ] Cadastro de serviços
* [ ] Gerenciamento de funcionários
* [ ] Histórico de atendimentos
* [ ] Notificações
* [ ] Integração com WhatsApp
* [ ] Dashboard administrativo
* [ ] Banco de dados PostgreSQL
* [ ] Deploy da aplicação
* [ ] Testes automatizados

---

## 🧠 O que estou aprendendo

Mais do que simplesmente desenvolver uma interface, este projeto está sendo utilizado para aprender a transformar requisitos em código.

Alguns dos principais aprendizados são:

> Como dividir uma interface em componentes?

> Como armazenar e atualizar informações utilizando estado?

> Como adicionar e remover elementos de uma lista?

> Como filtrar informações?

> Como transformar regras de negócio em lógica JavaScript?

> Como estruturar um projeto React de maneira organizada?

Esse processo faz parte da minha evolução como desenvolvedor.

---

## ▶️ Como executar o projeto

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

### 2. Entre na pasta

```bash
cd pet-shop-frontend
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm run dev
```

Depois, acesse a URL informada pelo Vite no terminal.

---

## 📌 Status

🚧 **Em desenvolvimento**

O projeto ainda está em evolução e novas funcionalidades serão adicionadas conforme avanço nos estudos de React e posteriormente na integração com Java + Spring Boot.

---

## 🎓 Créditos e referência

A proposta inicial deste projeto foi baseada no desafio de **Agendamento de Pet Shop da Rocketseat**, utilizado como referência para os estudos.

A implementação e evolução deste repositório fazem parte do meu processo de aprendizado e prática em desenvolvimento web.

**Créditos da proposta original:** Rocketseat 💜

---

## 👨‍💻 Autor

Desenvolvido por **Caio Santos** como projeto de estudo e evolução em desenvolvimento web.

---

⭐ Se este projeto foi útil ou interessante para você, considere deixar uma estrela no repositório!

Feito com 💜 e muito código.
