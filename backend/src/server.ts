import { createApp } from './app';
import { env } from './config/env';
import { logger } from './lib/logger';
import { prisma } from './lib/prisma';
import { alertsService } from './modules/alerts/alerts.service';

const app = createApp();

const server = app.listen(env.port, () => {
  logger.info(`Cryptelion API listening on http://localhost:${env.port} (${env.nodeEnv})`);
});

// Periodically evaluate price alerts.
const ALERT_INTERVAL_MS = 60_000;
const alertTimer = setInterval(() => {
  alertsService.evaluate().catch((err) => logger.error('Alert evaluation failed', err));
}, ALERT_INTERVAL_MS);

async function shutdown(signal: string) {
  logger.info(`Received ${signal}, shutting down...`);
  clearInterval(alertTimer);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
