import './TrustStrip.css';

const TrustStrip: React.FC = () => {
    return (
        <section className='trust' aria-label='Respaldo regulatorio'>
            <ul className='trustIn'>
                <li>
                    <strong>Agente Productor CNV N°2145</strong>
                    <span>Registrado en la Comisión Nacional de Valores</span>
                </li>
                <li>
                    <strong>Operás en Balanz e IOL</strong>
                    <span>Brokers regulados por la CNV</span>
                </li>
                <li>
                    <strong>Asesoramiento sin cargo</strong>
                    <span>Para armar tu cartera con criterio</span>
                </li>
            </ul>
        </section>
    );
};

export default TrustStrip;
