"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const PORT = 3001;
const FRONTEND_ORIGIN = 'http://localhost:3000';
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: FRONTEND_ORIGIN,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    await app.listen(PORT);
    console.log(`API running on http://localhost:${PORT}`);
    console.log(`CORS enabled for ${FRONTEND_ORIGIN}`);
}
bootstrap();
//# sourceMappingURL=main.js.map