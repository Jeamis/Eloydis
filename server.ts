import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleContact,
  handleDevis,
  handleHealth,
  handleRobots,
  handleSitemap,
} from './server/handlers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '256kb' }));

app.get('/api/health', (req: Request, res: Response) => handleHealth(req, res));
app.post('/api/devis', (req: Request, res: Response) => handleDevis(req, res));
app.post('/api/contact', (req: Request, res: Response) => handleContact(req, res));
app.get('/robots.txt', (req: Request, res: Response) => handleRobots(req, res));
app.get('/sitemap.xml', (req: Request, res: Response) => handleSitemap(req, res));

async function startStandaloneServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Eloydis server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startStandaloneServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}

export default app;
