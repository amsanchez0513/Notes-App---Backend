"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
process.env.NODE_ENV = (_a = process.env.NODE_ENV) !== null && _a !== void 0 ? _a : 'development';
const Log = new common_1.Logger('Main');
async function bootstrap() {
    const env = process.env.NODE_ENV;
    Log.log(`Creating application in ${env} mode`);
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { cors: true });
    const configService = app.get(config_1.ConfigService);
    app.enableCors({
        origin: configService.get('app.allowed_origins'),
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
//# sourceMappingURL=main.js.map