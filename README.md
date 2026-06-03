# Project-ToDo_List

Lista de tarefas simples desenvolvida com HTML, CSS e JavaScript.

O objetivo deste projeto foi praticar fundamentos de JavaScript no navegador, com foco em manipulação do DOM, eventos, controle de estado com array e renderização dinâmica da interface.

## Tecnologias

### Front-end

* HTML
* CSS
* JavaScript

### Ferramentas

* Git
* GitHub
* VS Code

## Funcionalidades

* Adicionar tarefas
* Remover tarefas da lista
* Renderizar tarefas dinamicamente na tela
* Limpar o campo de input após criar uma tarefa
* Manipular botões usando atributos de dados
* Atualizar a interface com base no estado da aplicação

## Estrutura do projeto

```txt
Project-ToDo_List/
├── index.html
├── script.js
├── style.css
└── README.md
```

## Como funciona

A aplicação utiliza um array como estado principal para armazenar as tarefas.

Quando o usuário adiciona uma nova tarefa, o valor do input é capturado, inserido no array e a lista é renderizada novamente na tela.

O fluxo principal da aplicação é:

```txt
Usuário digita uma tarefa
→ clica no botão de adicionar
→ o JavaScript captura o valor do input
→ a tarefa é adicionada ao array
→ a lista é renderizada novamente
→ a interface é atualizada
```

A remoção de tarefas é feita por meio de eventos nos botões da interface, utilizando atributos de dados para identificar qual item deve ser removido.

## Como rodar localmente

### Pré-requisitos

* Git
* Navegador instalado

### Clonar o repositório

```bash
git clone https://github.com/Pyrad-Time/Project-ToDo_List.git
cd Project-ToDo_List
```

### Abrir o projeto

Abra o arquivo `index.html` diretamente no navegador.

Também é possível usar a extensão **Live Server** no VS Code para executar o projeto localmente.

## Aprendizados

Durante o desenvolvimento deste projeto, pratiquei:

* Manipulação do DOM
* Captura de eventos
* Uso de arrays como estado da aplicação
* Renderização dinâmica
* Uso de funções para separar responsabilidades
* Uso de atributos `data-*`
* Métodos de array
* Limpeza de input após envio
* Organização básica de um projeto front-end

## Status

MVP finalizado.

O projeto permite adicionar, listar e remover tarefas utilizando JavaScript puro e manipulação direta do DOM.

## Autor

Desenvolvido por Marcos Vinicius de Azevedo.
