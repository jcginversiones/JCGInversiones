import { waInv, waRe } from '../contact';
import './Presentation.css';

interface PresentationProps {
    id: string;
}

const Presentation: React.FC<PresentationProps> = ({ id }) => {
    return (
        <section className='nosotros band bandWhite blush' id={id}>
            <div className='wrap'>
                <h2 className='h2'>Las personas detrás de cada decisión</h2>

                <div className='nosotrosGrid'>

                    <article className='persona'>
                        <img className='personaImg' src='/profile.png' alt='Ing. Juan Cruz Giacovino' loading='lazy' />
                        <div className='personaBody'>
                            <p className='personaArea'>Inversiones financieras</p>
                            <h3 className='personaName'>Ing. Juan Cruz Giacovino</h3>
                            <p className='personaRole'>Asesor financiero. Agente Productor CNV N°2145.</p>
                            <p className='personaDesc'>
                                Ingeniero (UBA), con experiencia en YPF y Edenor. Analista técnico especializado en mercados financieros. Ayuda a sus clientes a construir carteras de inversión sólidas, claras y adaptadas a cada perfil.
                            </p>
                            <div className='personaLinks'>
                                <a href={waInv()} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Consultá por WhatsApp</a>
                                <a href='https://www.youtube.com/@JCGINVERSIONES' target='_blank' rel='noopener noreferrer' className='personaSocial'>YouTube</a>
                                <a href='https://x.com/JCG00_' target='_blank' rel='noopener noreferrer' className='personaSocial'>X</a>
                                <a href='https://www.tiktok.com/@jcg00_' target='_blank' rel='noopener noreferrer' className='personaSocial'>TikTok</a>
                            </div>
                        </div>
                    </article>

                    <article className='persona themeGold'>
                        <img className='personaImg' src='/carolina-galante.jpg' alt='Carolina Galante' loading='lazy' />
                        <div className='personaBody'>
                            <p className='personaArea'>Real Estate</p>
                            <h3 className='personaName'>Carolina Galante</h3>
                            <p className='personaRole'>Asesora inmobiliaria matriculada.</p>
                            <p className='personaDesc'>
                                Especialista en compra, venta e inversión inmobiliaria. Con sólida trayectoria en el mercado de propiedades, acompaña a cada cliente en todo el proceso para que tome la mejor decisión con confianza.
                            </p>
                            <div className='personaLinks'>
                                <a href={waRe('Hola Carolina, quiero consultar por una propiedad')} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Consultá por WhatsApp</a>
                            </div>
                        </div>
                    </article>

                </div>
            </div>
        </section>
    );
};

export default Presentation;
