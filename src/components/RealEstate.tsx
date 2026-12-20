import { waRe, MAIL } from '../contact';
import './RealEstate.css';

const items = [
    {
        img: '/re-inversion.png',
        alt: 'Edificio de departamentos al atardecer',
        titulo: 'Inversión inmobiliaria',
        desc: 'Identificamos las oportunidades con mayor potencial de rentabilidad para que tu capital trabaje en el mercado correcto.',
        wa: 'Hola JCG Real Estate, me interesa invertir en inmuebles',
    },
    {
        img: '/re-compra.png',
        alt: 'Living de un departamento',
        titulo: 'Compra de departamentos',
        desc: 'Te acompañamos en todo el proceso para que decidas con información clara y criterio profesional.',
        wa: 'Hola JCG Real Estate, quiero comprar un departamento',
    },
    {
        img: '/re-venta.png',
        alt: 'Apretón de manos frente a una casa',
        titulo: 'Venta de propiedades',
        desc: 'Estrategia y acompañamiento profesional para vender tu propiedad al mejor precio posible.',
        wa: 'Hola JCG Real Estate, quiero vender mi propiedad',
    },
];

const RealEstate: React.FC = () => {
    return (
        <section className='re band bandWhite blush themeGold' id='realestate'>
            <div className='wrap'>
                <div className='reHead'>
                    <h2 className='h2'>Propiedades que trabajan por tu futuro</h2>
                    <p className='lead'>Compra, venta e inversión inmobiliaria con asesoramiento profesional en cada etapa.</p>
                </div>

                <div className='reGrid'>
                    {items.map((it) => (
                        <article className='reCard' key={it.titulo}>
                            <img className='reImg' src={it.img} alt={it.alt} loading='lazy' />
                            <div className='reShade'></div>
                            <div className='reBody'>
                                <h3 className='reTitulo'>{it.titulo}</h3>
                                <p className='reDesc'>{it.desc}</p>
                                <a
                                    href={waRe(it.wa)}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='reLink'
                                >
                                    Consultar por esto
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                <div className='reCta'>
                    <p className='reCtaText'>¿Querés saber más sobre nuestros servicios inmobiliarios?</p>
                    <div className='reCtaBtns'>
                        <a href={waRe('Hola JCG Real Estate, me interesa el servicio inmobiliario')} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Escribir por WhatsApp</a>
                        <a href={MAIL} className='btn btnLineInk'>Enviar un mail</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RealEstate;
