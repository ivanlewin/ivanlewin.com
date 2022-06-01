import { RepeatString } from '../../types/dates';

type estado =
  'En devolucion' |
  'En distribución' |
  'En sucursal' |
  'Entregado' |
  'No entregado';
type fechaDeAlta = `${RepeatString<`${number}`, 4>}-${RepeatString<`${number}`, 2>}-${RepeatString<`${number}`, 2>} ${RepeatString<`${number}`, 2>}:${RepeatString<`${number}`, 2>}`;
type servicio =
  'DOMICIL PREMIUM' |
  'Encomienda - Dist. Same Day' |
  'Encomienda corporativa' |
  'Encomienda eCommerce' |
  'Encomienda' |
  'MINORISTA ESTANDAR' |
  'Tarjeta Financiera Alta' |
  'Tarjeta financiera' |
  'Telefonía';

type Shipment = {
  codigoDeEnvioInterno: string;
  estado: estado;
  fechaDeAlta: fechaDeAlta;
  remitente: string;
  servicio: servicio;
  nombreSucursalDistribucion: string;
  codigoSucursalDistribucion: string; // 3 characters or ''
  idInternoDelCliente?: string;
  sucursalActual?: string,
  codigoSucursalActual?: string, // 3 characters
  sucursal_custodia?: string,
  direccion_sucursal_custodia?: string,
  horario_sucursal_custodia?: string,
};

type Evento =
  'Admision' |
  'AltaAutomatica' |
  'AltaPorRecanalizacion' |
  'AltaRemota' |
  'AsignacionACaja' |
  'Distribucion' |
  'EnvioEntregado' |
  'EnvioNoEntregado' |
  'ExpedicionHojaDeRutaDeViaje' |
  'FaltanBultosYRemitos' |
  'GestionTelefonica' |
  'OrdenDeEnvioCreada' |
  'RecepcionEnSucursalDestino' |
  'RectificacionDeMotivo' |
  'SolicitudDeRescate' |
  'Visita';

type Motivo =
  'Destinatario Desconocido' |
  'Dirección Incompleta' |
  'Direccion Incorrecta' |
  'Entregado' |
  'Envio' |
  'No fue visitado' |
  'No Responde Llamado';

type SubMotivo =
  'Entregado en Domicilio de Destinatario' |
  'Entregado en Sucursal Andreani' |
  'Entregado por Mostrador' |
  'No Existe Calle' |
  'Rotura de Vehiculo' |
  'VerificarDomicilio';

type dia = `${RepeatString<`${number}`, 2>}-${RepeatString<`${number}`, 2>}-${RepeatString<`${number}`, 4>}`;
type hora = `${RepeatString<`${number}`, 2>}:${RepeatString<`${number}`, 2>}`;

type Trace = {
  estado: string;
  subMotivo?: SubMotivo;
  fecha: {
    dia: dia;
    hora: hora;
  },
  rectificado: boolean,
  evento: Evento;
  motivo?: Motivo;
  sucursal: string;
};

export type ShipmentResponse = Shipment;
export type TracesResponse = Trace[];
