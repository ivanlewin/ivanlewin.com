import { Express } from 'express';
import type { COURIER } from './types/couriers';
import { COURIERS } from './couriers/constants';
import type { SHIPMENT_TYPE } from './couriers/correo-argentino/types';
import { SHIPMENT_TYPES } from './couriers/correo-argentino/constants';
import fetchMap from './couriers';

const registerRoutes = (app: Express) => {
  app.get('/', (req, res) => {
    res.send('Hello World!');
  });

  app.get('/shipment-status/', async (req, res) => {
    const { courier, trackingCode, shipmentType } = req.query;

    // validate courier
    if (!courier) {
      res.status(400).send('El courier (param:courier) es requerido y no se encontró');
      return;
    }
    if (courier && !((courier as string) in COURIERS)) {
      res.status(400).send(`El courier (param:courier) "${courier}" es inválido`);
      return;
    }

    // // validate shipmentType
    // if (!shipmentType) {
    //   res.status(400).send('El tipo de envío (param:shipmentType) es requerido y no se encontró');
    //   return;
    // }
    if (shipmentType && !SHIPMENT_TYPES.includes(shipmentType as any)) {
      res.status(400).send(`El tipo de envío (param:shipmentType) "${shipmentType}" es inválido`);
      return;
    }

    // validate trackingCode
    if (!trackingCode) {
      res.status(400).send('El código de seguimiento (param:trackingCode) es requerido y no se encontró');
      return;
    }
    if (typeof trackingCode !== 'string') {
      res.status(400).send(`El código de seguimiento (param:trackingCode) ${trackingCode} es inválido`);
      return;
    }

    const fetch = fetchMap[courier as COURIER];
    const r = await fetch(trackingCode, shipmentType as SHIPMENT_TYPE);
    res.json(r);
  });
};

export default registerRoutes;
