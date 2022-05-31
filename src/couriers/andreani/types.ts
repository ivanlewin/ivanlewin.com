type Shipment = {
  codigoDeEnvioInterno: string;
  estado: string;
  fechaDeAlta: string;
  remitente: string;
  servicio: string;
  nombreSucursalDistribucion: string;
  codigoSucursalDistribucion: string;
  idInternoDelCliente: string;
};

type Evento = 'Admision' | 'AltaAutomatica' | 'AltaRemota' | 'AsignacionACaja' | 'EnvioEntregado' | 'ExpedicionHojaDeRutaDeViaje' | 'RecepcionEnSucursalDestino' | 'Visita';
type Motivo = 'Entregado';
type SubMotivo = 'Entregado en Domicilio de Destinatario' | 'Entregado en Sucursal Andreani' | 'Entregado por Mostrador';

type Trace = {
  estado: string;
  rectificado: boolean,
  evento: Evento;
  sucursal: string;
  fecha: {
    dia: string;
    hora: string;
  },
  motivo?: Motivo;
  subMotivo?: SubMotivo;
};

export type ShipmentResponse = Shipment;
export type TracesResponse = Trace[];
