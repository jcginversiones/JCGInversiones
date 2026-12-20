import { waInv, waRe } from '../contact';
import './Header.css';

interface HeaderProps {
    id: string;
}

const Header: React.FC<HeaderProps> = ({ id }) => {
    return (
        <header className='hero' id={id}>
            <div className='heroTop bandDark diag dots'>
                <div className='wrap heroIntro'>
                    <h1 className='heroTitle'>Asesoramiento financiero e inmobiliario en Argentina</h1>
                    <p className='heroLead'>
                        Para personas, empresas y quienes quieren invertir en propiedades. Agente Productor CNV N°2145.
                    </p>
                    <div className='heroBtns'>
                        <a href={waInv()} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Pedir asesoría</a>
                        <a href='#services' className='btn btnLine'>Ver planes</a>
                    </div>
                </div>
            </div>

            <div className='entries'>
                <div className='wrap entriesGrid'>

                    <article className='entry'>
                        <img className='entryImg entryImgMarket' src='/hero-market.png' alt='' />
                        <div className='entryShade'></div>
                        <div className='entryBody'>
                            <h2 className='entryName'>Personas físicas</h2>
                            <p className='entryText'>Invertí tu dinero con criterio profesional: asesoramiento, herramientas de análisis y acceso al mercado de capitales.</p>
                            <div className='entryBtns'>
                                <a href='#services' className='btn btnRed'>Ver planes</a>
                                <a href={waInv()} target='_blank' rel='noopener noreferrer' className='entryLink'>Pedir asesoría</a>
                            </div>
                        </div>
                    </article>

                    <article className='entry'>
                        <img className='entryImg' src='/hero-empresas.png' alt='' />
                        <div className='entryShade'></div>
                        <div className='entryBody'>
                            <h2 className='entryName'>Empresas</h2>
                            <p className='entryText'>Mercado de capitales para tu empresa: financiamiento, tesorería y planificación patrimonial a través de brokers regulados.</p>
                            <div className='entryBtns'>
                                <a href='#empresas' className='btn btnRed'>Ver servicios</a>
                                <a href={waInv('Hola JCG Inversiones, consulta para empresa')} target='_blank' rel='noopener noreferrer' className='entryLink'>Hablar con un asesor</a>
                            </div>
                        </div>
                    </article>

                    <article className='entry themeGold'>
                        <img className='entryImg' src='/re-inversion.png' alt='' />
                        <div className='entryShade'></div>
                        <div className='entryBody'>
                            <h2 className='entryName'>Real Estate</h2>
                            <p className='entryText'>Invertí en propiedades con respaldo experto: compra, venta e inversión inmobiliaria, con acompañamiento en cada etapa.</p>
                            <div className='entryBtns'>
                                <a href='#realestate' className='btn btnRed'>Ver propiedades</a>
                                <a href={waRe('Hola JCG Real Estate, quiero consultar por una propiedad')} target='_blank' rel='noopener noreferrer' className='entryLink'>Escribir por WhatsApp</a>
                            </div>
                        </div>
                    </article>

                </div>
            </div>
        </header>
    );
};

export default Header;
