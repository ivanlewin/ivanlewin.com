import express from 'express';
import registerRoutes from './routes';

const app = express();
const port = 3000;

registerRoutes(app);

// eslint-disable-next-line no-console
app.listen(port, () => console.log(`Express is listening at http://localhost:${port}`));
