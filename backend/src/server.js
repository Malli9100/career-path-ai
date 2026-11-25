import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import app from './app.js';
import { ensureSeeded } from './seed/seedData.js';

async function bootstrap() {
  try {
    await connectDB();
    await ensureSeeded();

    app.listen(env.port, () => {
      console.log(`[Server] CareerPath AI API running on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    console.error('[Startup Error]', err);
    process.exit(1);
  }
}

bootstrap();
