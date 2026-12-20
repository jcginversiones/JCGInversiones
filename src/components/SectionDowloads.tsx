import CardServices from './CardServices';
import './SectionDowloads.css';

const SectionDowloads : React.FC = () =>{
    return(
        <section className='band bandLight blush' id='descargas'>
          <div className='wrap brokers'>
            <div className='brokersText'>
                <h2 className='h2'>Operá con los mejores brokers de Argentina</h2>
                <p>
                    Abrí tu cuenta para comprar y vender bonos, acciones, CEDEARs, FCI y más instrumentos, sin costo de apertura.
                </p>
                <p>
                    Te dejo los instructivos en PDF, paso a paso, de dos de las mejores plataformas, para que empecemos a trabajar juntos.
                </p>
            </div>

            <div className='brokersCards'>
                <CardServices 
                    title='IOL' 
                    img='/IOLWEB.png'
                    description='Fundada en mayo del 2000, en 2018 fue adquirida por el Grupo Supervielle. Agente de Liquidación y Compensación Integral (ALyCI) Nº 273/CNV, Agente Colocador y Distribuidor Integral de Fondos Comunes de Inversión (ACyDI FCI) Nº 1/CNV' 
                    filePath1='/APERTURA IOL.pdf' 
                    fileName1='IOL APERTURA'
                    filePath2='/REASIGNACION  IOL.pdf'
                    fileName2='IOL REASIGNACION'
                    />                 
                
                <CardServices
                title='Balanz'
                img='/BALANZWEB.png' 
                description='Mas de 20 años de experiencia de operador como Agente de Liquidación y Compensación en los mercados BYMA, MAE, MAV y Rofex. Las especies que se operan, son custodiadas por Caja de Valores S.A.' 
                filePath1='/APERTURA BALANZ.pdf' 
                fileName1='BALANZ APERTURA'
                filePath2='/REASIGNACION BALANZ.pdf'
                fileName2='BALANZ REASIGNACION'
                to='https://wa.me/541126778251?text=Hola%20Juan,%20ya%20tengo%20cuenta%20en%20Balanz%20y%20quiero%20que%20seas%20mi%20asesor'
                />
            </div>
          </div>
        </section>
    )
}

export default SectionDowloads;