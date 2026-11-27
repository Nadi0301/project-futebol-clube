# Futebol Clube

Aplicação back-end desenvolvida em **Node.js**, **TypeScript**, **Sequelize** e **MySQL** para gerenciamento de times, partidas e classificação de campeonato de futebol, seguindo arquitetura em camadas e **POO**.

## Sobre o Projeto

O **Futebol Clube** integra um front-end de visualização de tabela e partidas a uma API RESTful com autenticação, consulta de clubes, registro e atualização de placares de jogos e cálculo automático da classificação geral, como mandante e como visitante.

### Principais Recursos Implementados

- **Classificação do Campeonato**: Cálculo e ordenação de pontos, vitórias, empates, derrotas, gols pró, gols contra e saldo de gols (geral, mandantes e visitantes).
- **Times e Partidas**: Listagem de clubes, consulta de partidas em andamento ou finalizadas, cadastro de novos jogos, atualização de placares e encerramento de partidas.
- **Autenticação e Segurança**: Login com validação de credenciais, hash de senhas e autenticação via token JWT.
- **Modelagem e Arquitetura**: Uso de **Sequelize** com **MySQL**, tipagem estática em **TypeScript**, **Docker Compose** e testes automatizados.

## Tecnologias Utilizadas

- **Node.js**
- **TypeScript**
- **Express**
- **Sequelize**
- **MySQL**
- **JWT (JSON Web Token)**
- **Docker**

## Como Executar Localmente

1. Clone este repositório:
   ``bash
   git clone [https://github.com/Nadi0301/project-futebol-clube.git](https://github.com/Nadi0301/project-futebol-clube.git)
   ``

2. Acesse a pasta do projeto:
   ``bash
   cd project-futebol-clube
   ``

3. Instale as dependências e configure o ambiente (ou suba os serviços via Docker conforme o docker-compose.yml do repositório).

4. Inicie a aplicação de acordo com os scripts definidos no package.json.

---

Desenvolvido por **Nadijane Souza** — [GitHub](https://github.com/Nadi0301)
