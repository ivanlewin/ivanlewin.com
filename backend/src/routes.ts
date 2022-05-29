import { Express } from 'express';

const registerRoutes = (app: Express) => {
  app.get('/', (req, res) => {
    res.send('Hello World!');
  });

  app.get('/my-packages', (req, res) => {
    res.send('My packages');
  });
};

export default registerRoutes;
