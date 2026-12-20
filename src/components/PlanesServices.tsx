import { waInv, waRe, MAIL } from '../contact';
import './PlanesServices.css';

interface PlanesServicesProps {
    id: string;
}

const PlanesServices: React.FC<PlanesServicesProps> = ({ id }) => {
    return (
        <section className='planes band bandLight blush' id={id}>
            <div className='wrap'>
                <div className='planesHead'>
                    <h2 className='h2'>Elegí el plan que más se adapta a vos</h2>
                    <p className='lead'>Desde asesoramiento gratuito hasta herramientas profesionales de análisis e inversión inmobiliaria.</p>
                </div>

                <div className='planesGrid'>

                    <article className='plan'>
                        <p className='planArea'>Mercado de capitales</p>
                        <h3 className='planName'>Asesoramiento personalizado</h3>
                        <p className='planPrice'><span className='planAmount'>$0</span><span className='planPer'>sin cargo</span></p>
                        <p className='planDesc'>Asesoramiento financiero personalizado, sin costo, para que armes tu cartera con criterio y a través de brokers regulados.</p>
                        <ul className='planList'>
                            <li><i className='planDot' aria-hidden='true'></i>Asesoramiento personalizado</li>
                            <li><i className='planDot' aria-hidden='true'></i>Armado de cartera de inversión</li>
                            <li><i className='planDot' aria-hidden='true'></i>Directos con análisis de activos</li>
                            <li><i className='planDot' aria-hidden='true'></i>Apertura de cuenta en Balanz o IOL</li>
                            <li><i className='planDot' aria-hidden='true'></i>Acompañamiento en tus inversiones</li>
                        </ul>
                        <div className='planBtns'>
                            <a href={waInv('Hola JCG Inversiones, quiero el asesoramiento gratuito')} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Comenzar gratis</a>
                            <a href='#descargas' className='btn btnLineInk'>Ver cómo abrir cuenta</a>
                        </div>
                    </article>

                    <article className='plan planMain'>
                        <p className='planFlag'>Recomendado</p>
                        <p className='planArea'>Mercado de capitales</p>
                        <h3 className='planName'>Dashboard JCG</h3>
                        <p className='planPrice'><span className='planAmount'>USD 10</span><span className='planPer'>por mes</span></p>
                        <p className='planAlt'>o USD 100 por año: ahorrás 2 meses</p>
                        <p className='planDesc'>Dashboard profesional con herramientas avanzadas. Incluye una sesión mensual de revisión de cartera.</p>
                        <ul className='planList'>
                            <li><i className='planDot' aria-hidden='true'></i>Todo el plan gratuito incluido</li>
                            <li><i className='planDot' aria-hidden='true'></i>Acceso completo al Dashboard JCG</li>
                            <li><i className='planDot' aria-hidden='true'></i>1 sesión mensual de revisión de cartera</li>
                            <li><i className='planDot' aria-hidden='true'></i>Alertas y reportes exclusivos</li>
                            <li><i className='planDot' aria-hidden='true'></i>Soporte prioritario por WhatsApp</li>
                        </ul>
                        <div className='planBtns'>
                            <a href={waInv('Hola JCG Inversiones, quiero suscribirme al Dashboard')} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Suscribirme</a>
                            <a href='https://juancg00ginversiones.github.io/JCGdashboard/' target='_blank' rel='noopener noreferrer' className='btn btnLine'>Ver Dashboard</a>
                        </div>
                    </article>

                    <article className='plan planRE themeGold'>
                        <p className='planArea'>Real Estate</p>
                        <h3 className='planName'>Asesoramiento inmobiliario</h3>
                        <p className='planPrice'><span className='planAmount planAmountText'>A consultar</span></p>
                        <p className='planDesc'>Asesoramiento profesional para compra, venta e inversión inmobiliaria, con acompañamiento en cada etapa.</p>
                        <ul className='planList'>
                            <li><i className='planDot' aria-hidden='true'></i>Compra de departamentos</li>
                            <li><i className='planDot' aria-hidden='true'></i>Venta de propiedades</li>
                            <li><i className='planDot' aria-hidden='true'></i>Inversión inmobiliaria estratégica</li>
                            <li><i className='planDot' aria-hidden='true'></i>Análisis de mercado inmobiliario</li>
                            <li><i className='planDot' aria-hidden='true'></i>Acompañamiento en todo el proceso</li>
                        </ul>
                        <div className='planBtns'>
                            <a href={waRe('Hola JCG Real Estate, quiero asesoramiento inmobiliario')} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Consultar por WhatsApp</a>
                            <a href={MAIL} className='btn btnLineInk'>Enviar un mail</a>
                        </div>
                    </article>

                </div>
            </div>
        </section>
    );
};

export default PlanesServices;
