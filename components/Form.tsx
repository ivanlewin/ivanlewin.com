import { useEffect, useState } from 'react';
import axios from 'axios';

const COURIERS = {
    'correo-argentino': 'Correo Argentino',
    andreani: 'Andreani',
    oca: 'OCA',
} as const;

type COURIER = keyof typeof COURIERS;

const Form = (): JSX.Element => {

    const [courier, setCourier] = useState('');
    const [trackingCode, setTrackingCode] = useState('');
    const [shipmentType, setShipmentType] = useState('');

    const shipmentTypeMap = {
        'correo-argentino': [
            'NACIONAL_NACIONAL_PLUS',
            'NACIONAL_NACIONAL_REGULAR',
            'NACIONAL_INTERNACIONAL',
            'INTERNACIONAL_NACIONAL',
            'DNI',
            'PASAPORTE',
            'ECOMMERCE',
            'MERCADOLIBRE'
        ],
        andreani: [],
        oca: [
            'PAQUETE',
            'ENTRADA_A_ESPECTACULO',
            'DNI_PASAPORTE',
            'TARJETA_OCA_GEO',
            'TARJETA_SUBE',
            'POSTAL',
            'CARTADOCUMENTO_TELEGRMA_CONFRONTE',
        ]
    };

    useEffect(() => {
        setShipmentType('');
    }, [courier]);

    const shipmentTypeOptions = COURIERS.hasOwnProperty(courier) ? shipmentTypeMap[(courier as COURIER)] : [];

    const handleCourierChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
        event.preventDefault();
        event.stopPropagation();
        setCourier(event.target.value);
    };
    const handleTrackingCodeChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        event.preventDefault();
        event.stopPropagation();
        setTrackingCode(event.target.value);
    };
    const handleShipmentTypeChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
        event.preventDefault();
        event.stopPropagation();
        setShipmentType(event.target.value);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
        event.preventDefault();
        event.stopPropagation();

        const url = new URL('http://localhost:3000/shipment-status');
        url.searchParams.append('courier', courier);
        url.searchParams.append('trackingCode', trackingCode);
        url.searchParams.append('shipmentType', shipmentType);
        try {
            const response = await axios.get(url.toString());
            const { data } = response;
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit} >
            <div className='flex flex-col items-center text-gray-200'>
                <label>
                    Courier
                    <select
                        required
                        name='courier'
                        value={courier}
                        onChange={handleCourierChange}
                        className='ml-4 text-black'
                    >
                        <option disabled value='' >-- Couriers --</option>
                        {Object.entries(COURIERS).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                </label>
                {shipmentTypeOptions.length > 0 ? (
                    <label>
                        Tipo de envío
                        <select
                            required
                            name='shipmentType'
                            value={shipmentType}
                            onChange={handleShipmentTypeChange}
                            className='ml-4 text-black'
                        >
                            <option disabled value='' >-- Tipos de envío --</option>
                            {shipmentTypeOptions.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </label>
                ) : null}
                <label>
                    Número de seguimiento
                    <input
                        required
                        name='trackingCode'
                        value={trackingCode}
                        onChange={handleTrackingCodeChange}
                        className='ml-4 text-black'
                    />
                </label>
                <button type='submit'>Buscar</button>
            </div>
        </form>
    );
};

export default Form;