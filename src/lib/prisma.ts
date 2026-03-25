import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../../generated/prisma/index.js";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaBetterSqlite3({ url: connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };

//O que é este arquivo?
//É o arquivo de Configuração da Conexão com o Banco de Dados.

//O que cada parte faz?
//Lê as Configurações: Ele vai até o arquivo .env para saber onde o banco de dados está escondido (a DATABASE_URL).

//Define o "Motor" (Adapter): Ele usa o better-sqlite3.Ele faz o Prisma conversar com o SQLite de um jeito muito mais ágil.

//Cria o "Controle Remoto" (PrismaClient): Ele cria o objeto prisma. É através desse objeto que você vai dar ordens ao banco, como: "Prisma, salve esse usuário" ou "Prisma, me mostre todos os produtos".

//Por que ele está na pasta lib?
//Para organização. Em vez de repetir esse código em todos os arquivos da sua API, você configura aqui uma única vez e "empresta" (exporta) para o resto do projeto.