# Taskflow - Sistema de Controle de Tarefas

## Descrição do Projeto
Um sistema simples de gerenciamento de tarefas pessoais (to-do list), onde é possível criar, visualizar, editar e deletar tarefas, além de marcá-las como concluídas e organizá-las por categorias.
O projeto foi desenvolvido para fixar os conceitos de Components, Services, Routing, Data Binding e Diretivas utilizando Angular.

## Funcionalidades Implementadas
- **Dashboard:** Exibe o total de tarefas, tarefas pendentes, tarefas concluídas e pendentes agrupadas por prioridade.
- **Gestão de Tarefas (CRUD):**
  - Cadastro de nova tarefa com título, descrição, categoria e prioridade.
  - Listagem de todas as tarefas.
  - Edição de tarefa existente.
  - Exclusão de tarefa (com confirmação).
  - Marcação de tarefa como concluída/pendente.
- **Filtros e Busca:**
  - Filtragem por categoria (Trabalho, Pessoal, Estudos, Outros).
  - Filtragem por prioridade (Alta, Média, Baixa).
  - Filtragem por status (Pendentes, Concluídas, Todas).
  - Busca textual por título ou descrição.

## Como Instalar e Rodar
1. Certifique-se de ter o Node.js instalado em sua máquina.
2. Abra o terminal na pasta do projeto (`taskflow`).
3. Execute o comando para instalar as dependências:
   ```bash
   npm install
   ```
4. Execute o projeto localmente com:
   ```bash
   npm start
   ```
   ou
   ```bash
   ng serve
   ```
5. Acesse `http://localhost:4200` em seu navegador.

*(Nota: Os dados são armazenados na memória, portanto, recarregar a página irá restaurar os dados de exemplo).*
