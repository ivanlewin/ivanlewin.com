import express from 'express';
import cors from 'cors';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import registerRoutes from './routes';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.tz.setDefault('America/Argentina/Buenos_Aires');
const port = process.env.PORT || 3000;

const app = express();
app.use(cors());
registerRoutes(app);

// eslint-disable-next-line no-console
app.listen(port, () => console.log(`Express is listening at port ${port}`));
