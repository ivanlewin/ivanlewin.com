import { useState } from "react";
import axios from "axios";

const Form = (): JSX.Element => {

    const [courier, setCourier] = useState('');
    const [trackingCode, setTrackingCode] = useState('');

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

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
        event.preventDefault();
        event.stopPropagation();

        const url = new URL('http://localhost:3000/shipment-status');
        url.searchParams.append('courier', courier);
        url.searchParams.append('trackingCode', trackingCode);
        try {
            const response = await axios.get(url.toString());
            console.log(response);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className='text-gray-200'>
            <label>
                Courier
                <select className='text-black' required id="lang" onChange={handleCourierChange} value={courier}>
                    <option value='' disabled>-- Couriers --</option>
                    <option value='correo-argentino'>Correo Argentino</option>
                    <option value='andreani'>Andreani</option>
                    <option value='oca'>OCA</option>
                </select>
            </label>
            <label>
                Número de seguimiento
                <input required value={trackingCode} onChange={handleTrackingCodeChange} />
            </label>
            <button type='submit'>Buscar</button>
        </form>
    );
};

export default Form;