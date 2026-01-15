import { SequelizeModule } from '@nestjs/sequelize';
import { confEnv } from './config.env';

const mysql = SequelizeModule.forRoot({
    dialect: 'mysql',
    host: 'localhost',
    port: 3307,
    username: 'root',
    password: '',
    database: 'belajar-nest',
    autoLoadModels: true,
    synchronize: false
});

export { mysql };