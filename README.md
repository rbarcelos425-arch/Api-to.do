# API-to.do
/*
    ALUNOS: Rafael e Andriele
*/

Para fazer funcionar:
  cp .env.example .env
  npm install
  npx prisma generate
  npx prisma migrate

http://localhost:3000/users POST

{
  "name": "Professor",
  "email": "professor@gmail.com",
  "password": "senha_professor"
}

http://localhost:3000/auth POST

{
  "email": "professor@gmail.com",
  "password": "senha_professor"
}

http://localhost:3000/todos POST

{
  "task": "Criar rede de dados"
}

http://localhost:3000/todos PUT

{
  "task": "Testar a minha API (CONCLUÍDO!)",
  "finished": true
}
