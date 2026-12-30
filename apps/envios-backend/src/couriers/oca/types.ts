import type { EPOCH, RepeatString } from '../../types/dates';

type Sucursal = string;
type Estados_LogEstado =
  'Admitido en OCA' |
  'Arribado a Sucursal de Destino' |
  'Devolución en Proceso' |
  'Devuelto al Remitente' |
  'En proceso de Retiro' |
  'En Proceso en OCA' |
  'En viaje a Sucursal de Destino' |
  'Entregado' |
  'Envío Entregado Finalizado.' |
  'Estado de Visita ONLINE (Entregado)' |
  'Estado de Visita ONLINE (No Responde)' |
  'Estado de Visita ONLINE (No Visitado)' |
  'No entregado (No Responde)' |
  'No entregado (No Visitado)' |
  'No entregado (Siniestro)' |
  'No retirado en Origen (Sin Motivo)' |
  'Pendiente de Ingreso a OCA' |
  'Procesado en OCA' |
  'Programado para visita a domicilio' |
  'Reprogramado para nueva visita' |
  'Retirado en Origen' |
  'Visita a Domicilio en Curso';
type Estado_LogEstado = `${Extract<Estados_LogEstado, string>} - ${Sucursal}`;

type Fecha = `${RepeatString<`${number}`, 2>}/${RepeatString<`${number}`, 2>}/${RepeatString<`${number}`, 4>}`;
export type LogEstado = {
  Idestado: number;
  Estado: Estado_LogEstado;
  Fecha: Fecha;
  FechaCompleta: `/Date(${EPOCH})/`;
  Sucursal: string;
};

type Estado1 = 'Admitido' | 'Retirado';
type Estado2 = 'Llegó a nuestra sucursal';
type Estado3 = `Visita a Domicilio ${number}`;
type Estado4 = 'Entregado' | 'Devuelto al Remitente';
type Estados_Fecha = `${RepeatString<`${number}`, 2>}/${RepeatString<`${number}`, 2>}/${RepeatString<`${number}`, 4>}`;
type Envio = {
  IdPieza: number,
  NumeroEnvio: string,
  NroRemito: string,
  NumeroOblea: null,
  CantidadPaquetes: number,
  DestinatarioNombre: string,
  DestinatarioDomicilio: string,
  RetiroDomicilio: string,
  RemitenteNombre: string,
  RemitenteDomicilio: string,
  LineaDeTiempo: {
    Estado1: Estado1;
    Estado2: Estado2;
    Estado3: Estado3;
    Estado4: Estado4;
    Estado1Fecha: Estados_Fecha;
    Estado2Fecha: Estados_Fecha;
    Estado3Fecha: Estados_Fecha;
    Estado4Fecha: Estados_Fecha;
    VisitaNumero: number,
    EsperaEnSucursal: string,
    ASucursal: boolean,
    EstadoActivo: number;
  };
};

export type ShipmentResponse = {
  Envio: Envio;
  EnSeguimiento: boolean;
  Alias: string;
  Status: {
    Codigo: number,
    Texto: string;
  };
  LogEstados: LogEstado[];
};
