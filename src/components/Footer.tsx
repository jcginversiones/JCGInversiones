import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className='footer'>
            <div className='footerIn'>
                <div className='footerCols'>
                    <div className='footerBrand'>
                        <p className='footerName'>JCG Inversiones</p>
                        <p className='footerText'>Asesoramiento financiero e inmobiliario en Argentina.</p>
                        <div className='footerCnv'>
                            <img src='/cnv-logo.png' alt='Logo de la Comisión Nacional de Valores' width='88' height='89' loading='lazy' />
                            <p>Agente Productor registrado ante la Comisión Nacional de Valores bajo el N°&nbsp;2145.</p>
                        </div>
                    </div>

                    <nav className='footerCol' aria-label='Secciones'>
                        <p className='footerTitle'>Secciones</p>
                        <a href='#services'>Inversiones</a>
                        <a href='#empresas'>Empresas</a>
                        <a href='#realestate'>Real Estate</a>
                        <a href='#presentation'>Nosotros</a>
                        <a href='#contact'>Contacto</a>
                    </nav>

                    <nav className='footerCol' aria-label='Ecosistema JCG'>
                        <p className='footerTitle'>Ecosistema JCG</p>
                        <a href='https://juancg00ginversiones.github.io/JCGdashboard/' target='_blank' rel='noopener noreferrer'>Dashboard JCG</a>
                    </nav>
                </div>

                <p className='footerLegal'>
                    Toda inversión implica riesgo, incluida la pérdida del capital. Los rendimientos pasados no garantizan resultados futuros. La información de este sitio es de carácter informativo y no constituye una recomendación personalizada de inversión.
                </p>
                <p className='footerCredits'>Diseñado y desarrollado por @/oidmortvles</p>
            </div>
        </footer>
    );
};

export default Footer;
