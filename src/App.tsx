import './App.css';
import Header from './components/Header';
import TrustStrip from './components/TrustStrip';
import PlanesServices from './components/PlanesServices';
import EmpresasServices from './components/EmpresasServices';
import RealEstate from './components/RealEstate';
import Herramientas from './components/Herramientas';
import SectionDowloads from './components/SectionDowloads';
import Presentation from './components/Presentation';
import Contact from './components/Contact';

function App() {
    return (
        <>
            <Header id="header" />
            <TrustStrip />
            <PlanesServices id="services" />
            <EmpresasServices id="empresas" />
            <RealEstate />
            <Herramientas />
            <SectionDowloads />
            <Presentation id="presentation" />
            <Contact id="contact" />
        </>
    )
}

export default App;
