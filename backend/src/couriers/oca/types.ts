import type { DDMMYYYY, EPOCH } from '../../types/dates';

type Sucursal = string;
type Estados_LogEstado = 'Admitido en OCA' | 'Arribado a Sucursal de Destino' | 'En Proceso en OCA' | 'En viaje a Sucursal de Destino' | 'Envío Entregado Finalizado.' | 'Pendiente de Ingreso a OCA' | 'Procesado en OCA' | 'Programado para visita a domicilio' | 'Visita a Domicilio en Curso';
type Estado_LogEstado = `${Extract<Estados_LogEstado, string>} - ${Sucursal}`;

type LogEstado = {
  Idestado: number;
  Estado: Estado_LogEstado;
  Fecha: DDMMYYYY;
  FechaCompleta: `/Date(${EPOCH})/`;
  Sucursal: string;
};

type Estados_Envio = 'Admitido' | 'Llegó a nuestra sucursal' | 'Visita a Domicilio 2' | 'Entregado';

type Envio = {
  IdPieza: number,
  NumeroEnvio: string,
  NroRemito: string,
  NumeroOblea: any,
  CantidadPaquetes: number,
  DestinatarioNombre: string,
  DestinatarioDomicilio: string,
  RetiroDomicilio: string,
  RemitenteNombre: string,
  RemitenteDomicilio: string,
  LineaDeTiempo: {
    VisitaNumero: number,
    EsperaEnSucursal: string,
    ASucursal: boolean,
    EstadoActivo: number;
    Estado1: Estados_Envio;
    Estado2: Estados_Envio;
    Estado3: Estados_Envio;
    Estado4: Estados_Envio;
    Estado1Fecha: DDMMYYYY;
    Estado2Fecha: DDMMYYYY;
    Estado3Fecha: DDMMYYYY;
    Estado4Fecha: DDMMYYYY;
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
