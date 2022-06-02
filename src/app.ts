import express from 'express';
import cors from 'cors';
import registerRoutes from './routes';

const port = process.env.PORT || 3000;

const app = express();
app.use(cors());
registerRoutes(app);

// eslint-disable-next-line no-console
app.listen(port, () => console.log(`Express is listening at http://localhost:${port}`));
