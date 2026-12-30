import { RepeatString } from '../../types/dates';
import { SHIPMENT_TYPES } from './constants';

export type SHIPMENT_TYPE = typeof SHIPMENT_TYPES[number];

type codigoEvento =
    'EN PODER DEL CARTERO' |
    'EN PROCESO DE ADUANA' |
    'EN PROCESO DE CLASIFICACIÓN' |
    'INTENTO DE ENTREGA' |
    'LLEGADA AL CENTRO DE PROCESAMIENTO' |
    'LLEGADA DEL PAÍS';
type fechaEvento = `${RepeatString<`${number}`, 2>}-${RepeatString<`${number}`, 2>}-${RepeatString<`${number}`, 4>} ${RepeatString<`${number}`, 2>}:${RepeatString<`${number}`, 2>}`;
type estadoEntrega =
    '0' |
    `DOMICILIO CERRADO/${number} VISITA` |
    'EN ESPERA EN SUCURSAL' |
    'ENTREGA EN SUCURSAL';
type Evento = {
    codigoEvento: codigoEvento,
    fechaEvento: fechaEvento,
    planta: string,
    estadoEntrega: estadoEntrega,
    motivoNoEntrega: string,
    nombrePais: string; // can be empty string
};
export type Response = {
    rta: string;
    code: number;
    data: {
        eventos: Evento[];
        id: string;
        codigoProducto: string; // 2 characters
        codigoPais: string; // 2 characters
        cantidad: number;
    };
};
