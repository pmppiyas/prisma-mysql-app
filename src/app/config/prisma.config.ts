// import 'dotenv/config';
// import { PrismaPg } from '@prisma/adapter-pg';
// import { ENV } from './env.config';
// import { PrismaClient } from '@prisma/client';

// const adapter = new PrismaPg({
//   connectionString: ENV.DATABASE_URL,
// });

// const prisma = new PrismaClient({
//   adapter,
// });

// export default prisma;



import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { ENV } from './env.config';

const adapter = new PrismaMariaDb({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: ENV.DB_PASSWORD,
  database: 'my_app',
});

const prisma = new PrismaClient({
  adapter,
});

export default prisma;
