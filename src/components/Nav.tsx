import './Nav.css';

const closeMenu = (e: React.MouseEvent<HTMLElement>) => {
    const menu = e.currentTarget.closest('details');
    if (menu) menu.removeAttribute('open');
};

const Nav: React.FC = () => {
    return (
        <nav className='nav' aria-label='Principal'>
            <div className='navIn'>
                <a href='#header' className='navBrand'>
                    <img src='/logo-new.png' alt='Logo JCG Inversiones' width={46} height={46} />
                    <span className='navBrandText'>
                        <span className='navBrandName'>JCG Inversiones</span>
                        <span className='navBrandSub'>Asesoramiento integral</span>
                    </span>
                </a>

                <ul className='navLinks'>
                    <li><a href='#services'>Inversiones</a></li>
                    <li><a href='#empresas'>Empresas</a></li>
                    <li><a href='#realestate'>Real Estate</a></li>
                    <li><a href='#presentation'>Nosotros</a></li>
                    <li><a href='#contact'>Contacto</a></li>
                </ul>

                <div className='navEco'>
                    <a href='https://jcgstrategic.com' target='_blank' rel='noopener noreferrer' className='navEcoGold'>JCG Strategic</a>
                    <a href='https://juancg00ginversiones.github.io/JCGdashboard/' target='_blank' rel='noopener noreferrer' className='navEcoRed'>Dashboard</a>
                </div>

                <details className='navMenu'>
                    <summary aria-label='Abrir menú'>
                        <svg width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' aria-hidden='true'>
                            <path d='M4 7h16M4 12h16M4 17h16' />
                        </svg>
                        <span>Menú</span>
                    </summary>
                    <div className='navPanel'>
                        <a href='#services' onClick={closeMenu}>Inversiones</a>
                        <a href='#empresas' onClick={closeMenu}>Empresas</a>
                        <a href='#realestate' onClick={closeMenu}>Real Estate</a>
                        <a href='#presentation' onClick={closeMenu}>Nosotros</a>
                        <a href='#contact' onClick={closeMenu}>Contacto</a>
                        <div className='navPanelEco'>
                            <a href='https://juancg00ginversiones.github.io/JCGdashboard/' target='_blank' rel='noopener noreferrer' className='navEcoRed'>Dashboard</a>
                            <a href='https://jcgstrategic.com' target='_blank' rel='noopener noreferrer' className='navEcoGold'>JCG Strategic</a>
                        </div>
                    </div>
                </details>
            </div>
        </nav>
    );
};

export default Nav;
