import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Set env to development if not defined
process.env.NODE_ENV = process.env.NODE_ENV ?? 'development';

const Log = new Logger('Main');

async function bootstrap() {
    const env = process.env.NODE_ENV;

    Log.log(`Creating application in ${env} mode`);

    const app = await NestFactory.create(
        AppModule,
        { cors: true }
        // [ 'development' ].includes(env)
        //     ? undefined
        //     : { logger: [ 'warn', 'error' ] }
    );
    const configService = app.get(ConfigService);
    app.enableCors({
        origin: configService.get<string[]>('app.allowed_origins'),
        // origin: 'https://localhost:5174'
    });

    const port = 3018;

    Log.log(`App is listening on port: ${port}`);

    await app.listen(port);
}

bootstrap();

process.on('unhandledRejection', (reason, promise) => {
    Log.log(`Encountered unhandled rejection with reason: ${reason}`);

    promise.catch(error => {
        Log.error(`Error encountered: ${error}`);
        Log.error(error.stack);
    });
});
