import { waInv } from '../contact';
import './EmpresasServices.css';

interface EmpresasServicesProps {
    id: string;
}

const servicios = [
    {
        titulo: 'Fondo de Asistencia Laboral (FAL)',
        desc: 'Toda empresa con empleados debe destinar un porcentaje de sus contribuciones patronales a un fondo a nombre propio y elegir un administrador autorizado por la CNV. Te acompañamos en el proceso completo, sin costo neto real para la empresa.',
        beneficio: 'Sin costo neto — se compensa con la reducción equivalente en contribuciones patronales.',
    },
    {
        titulo: 'Financiamiento Alternativo',
        desc: 'Cheques de pago diferido, pagarés bursátiles y Obligaciones Negociables como complemento al crédito bancario tradicional. Más opciones para financiar capital de trabajo, con tasas que suelen ser más competitivas que el descuento bancario.',
        beneficio: 'Acceso a fuentes de financiamiento diversificadas, sin depender de una sola entidad.',
    },
    {
        titulo: 'Ahorro de Costos Operativos',
        desc: 'Operar a través de una cuenta comitente puede reducir la carga del impuesto a los débitos y créditos, según el caso de cada empresa. Además, los eCheqs se operan con mayor flexibilidad que en el circuito bancario tradicional y con trazabilidad completa.',
        beneficio: 'Posible reducción de costos por impuesto al cheque; conviene validarlo con tu contador.',
    },
    {
        titulo: 'Gestión de Liquidez y Tesorería',
        desc: 'Los excedentes de tu empresa no deberían quedar ociosos. Diseñamos una estrategia de tesorería con instrumentos de distinto plazo y volatilidad, para que la caja rinda mientras espera ser utilizada y los vencimientos fiscales estén cubiertos.',
        beneficio: 'Excedentes invertidos en instrumentos de baja volatilidad: money market, FCI, plazos fijos.',
    },
    {
        titulo: 'Resguardo Patrimonial en Dólares',
        desc: 'Dolarizá excedentes de la empresa o de los socios vía cuenta comitente, con mayor flexibilidad operativa que el circuito bancario tradicional. Una herramienta simple y regulada para proteger el valor del patrimonio.',
        beneficio: 'Mayor flexibilidad y acceso que el banco para dolarizar excedentes empresariales.',
    },
    {
        titulo: 'Planificación Patrimonial de Socios',
        desc: 'Distribución de utilidades en acciones liberadas o cuotapartes de FCI, excluidas de la retención del 7% de Impuesto Cedular que aplica a distribuciones en efectivo. Las acciones de sociedades cotizantes también quedan excluidas de Bienes Personales del accionista.',
        beneficio: 'Distribución de utilidades con menor carga fiscal, dentro del marco regulatorio vigente.',
    },
];

const EmpresasServices: React.FC<EmpresasServicesProps> = ({ id }) => {
    return (
        <section className='empresas band bandDark diag' id={id}>
            <div className='wrap'>
                <div className='empresasHead'>
                    <h2 className='h2'>Mercado de capitales para tu empresa</h2>
                    <p className='lead'>
                        Ejecutado bajo licencia CNV N°2145, a través de brokers regulados (Balanz e IOL).
                        Tu empresa accede al mercado de capitales con respaldo profesional y regulado.
                    </p>
                </div>

                <div className='empresasList'>
                    {servicios.map((s) => (
                        <article className='empresaItem' key={s.titulo}>
                            <h3 className='empresaTitulo'>{s.titulo}</h3>
                            <p className='empresaDesc'>{s.desc}</p>
                            <p className='empresaBeneficio'>{s.beneficio}</p>
                        </article>
                    ))}
                </div>

                <div className='empresasCta'>
                    <div>
                        <h3 className='empresasCtaTitulo'>¿Querés ver cuáles aplican a tu empresa?</h3>
                        <p className='empresasCtaDesc'>
                            Para automatización de procesos, análisis de negocio y liderazgo organizacional,
                            trabajamos en conjunto con JCG Strategic.
                        </p>
                    </div>
                    <div className='empresasCtaBtns'>
                        <a
                            href={waInv('Hola JCG Inversiones, quiero hablar con un asesor para mi empresa')}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='btn btnWhite'
                        >
                            Hablar con un asesor
                        </a>
                        <a
                            href='https://jcgstrategic.com'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='btn btnLine'
                        >
                            Conocer JCG Strategic
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EmpresasServices;
