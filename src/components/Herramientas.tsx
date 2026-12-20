import { useState } from 'react';
import './Herramientas.css';
import { waRe, MAIL } from '../contact';

type Tab = 'compra' | 'venta' | 'alquiler';

/* Formato propio (no toLocaleString) para que el servidor y el navegador escriban lo mismo */
const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const usd = (n: number) => 'USD ' + miles(n);
const decimal = (n: number, d = 1) => n.toFixed(d).replace('.', ',');
const pct = (n: number) => decimal(n, 1) + '%';
const num = (s: string) => {
    const v = parseFloat(s.replace(',', '.'));
    return isNaN(v) || v < 0 ? 0 : v;
};

interface FieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (v: string) => void;
    step?: string;
    max?: string;
}

const Field: React.FC<FieldProps> = ({ id, label, value, onChange, step = '1', max }) => (
    <label className='f' htmlFor={id}>
        <span>{label}</span>
        <input
            id={id}
            type='number'
            inputMode='decimal'
            min='0'
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    </label>
);

interface Row {
    label: string;
    value: string;
    total?: boolean;
}

interface ResultProps {
    label: string;
    big: string;
    sub: string;
    rows: Row[];
}

const Result: React.FC<ResultProps> = ({ label, big, sub, rows }) => (
    <aside className='calcOut' aria-live='polite'>
        <p className='outLabel'>{label}</p>
        <p className='outBig'>{big}</p>
        <p className='outSub'>{sub}</p>
        <ul className='rows'>
            {rows.map((r) => (
                <li key={r.label} className={r.total ? 'tot' : undefined}>
                    <span>{r.label}</span>
                    <b>{r.value}</b>
                </li>
            ))}
        </ul>
    </aside>
);

/* ---------- Comprar ---------- */
const Compra: React.FC = () => {
    const [precio, setPrecio] = useState('120000');
    const [com, setCom] = useState('3');
    const [esc, setEsc] = useState('2');
    const [sel, setSel] = useState('1.75');
    const [ins, setIns] = useState('1');
    const [exento, setExento] = useState(false);

    const p = num(precio);
    const c = (p * num(com) / 100) * 1.21;
    const e = (p * num(esc) / 100) * 1.21;
    const s = exento ? 0 : p * num(sel) / 100;
    const i = p * num(ins) / 100;
    const g = c + e + s + i;

    return (
        <div className='calc'>
            <div className='calcForm'>
                <h3 className='calcH'>Cuánto necesito para comprar</h3>
                <p className='calcP'>Además del precio, quien compra paga gastos que se suman al momento de escriturar. Cargá el precio y mirá el total.</p>
                <Field id='c_precio' label='Precio del departamento (USD)' value={precio} onChange={setPrecio} step='1000' />
                <div className='inc'>
                    <p className='incT'>Qué incluye este cálculo</p>
                    <ul>
                        <li><b>Comisión inmobiliaria</b> más IVA, a cargo de quien contrata al corredor.</li>
                        <li><b>Honorarios del escribano</b> más IVA. En general los paga el comprador, que elige al escribano.</li>
                        <li><b>Impuesto de sellos</b>, que se reparte entre comprador y vendedor. Hay exención para vivienda única.</li>
                        <li><b>Inscripción y certificados</b> en el Registro de la Propiedad.</li>
                    </ul>
                    <p className='incM'>No incluye mudanza, reformas, expensas ni gastos de un crédito hipotecario, si lo usás.</p>
                </div>
                <details className='adj'>
                    <summary>Ajustar porcentajes</summary>
                    <div className='f2'>
                        <Field id='c_com' label='Comisión (%)' value={com} onChange={setCom} step='0.25' />
                        <Field id='c_esc' label='Escribano (%)' value={esc} onChange={setEsc} step='0.25' />
                    </div>
                    <div className='f2'>
                        <Field id='c_sel' label='Sellos del comprador (%)' value={sel} onChange={setSel} step='0.05' />
                        <Field id='c_ins' label='Inscripción y certificados (%)' value={ins} onChange={setIns} step='0.25' />
                    </div>
                    <label className='chk' htmlFor='c_exe'>
                        <input id='c_exe' type='checkbox' checked={exento} onChange={(ev) => setExento(ev.target.checked)} />
                        <span>Vivienda única con exención de sellos</span>
                    </label>
                </details>
            </div>
            <Result
                label='Necesitás tener disponible'
                big={usd(p + g)}
                sub={'Los gastos son aproximadamente el ' + pct(p ? (g / p) * 100 : 0) + ' del precio'}
                rows={[
                    { label: 'Precio', value: usd(p) },
                    { label: 'Comisión inmobiliaria con IVA', value: usd(c) },
                    { label: 'Escribano con IVA', value: usd(e) },
                    { label: 'Sellos del comprador', value: usd(s) },
                    { label: 'Inscripción y certificados', value: usd(i) },
                    { label: 'Total', value: usd(p + g), total: true },
                ]}
            />
        </div>
    );
};

/* ---------- Vender ---------- */
const Venta: React.FC = () => {
    const [precio, setPrecio] = useState('120000');
    const [com, setCom] = useState('3');
    const [sel, setSel] = useState('1.75');
    const [otr, setOtr] = useState('0.5');

    const p = num(precio);
    const c = (p * num(com) / 100) * 1.21;
    const s = p * num(sel) / 100;
    const o = p * num(otr) / 100;
    const g = c + s + o;

    return (
        <div className='calc'>
            <div className='calcForm'>
                <h3 className='calcH'>Cuánto me queda al vender</h3>
                <p className='calcP'>Del precio de venta se descuentan los gastos de la operación. Cargá el precio y mirá lo que te queda.</p>
                <Field id='v_precio' label='Precio de venta (USD)' value={precio} onChange={setPrecio} step='1000' />
                <div className='inc'>
                    <p className='incT'>Qué incluye este cálculo</p>
                    <ul>
                        <li><b>Comisión inmobiliaria</b> más IVA, a cargo de quien contrata al corredor.</li>
                        <li><b>Impuesto de sellos</b>, la parte que le toca al vendedor.</li>
                        <li><b>Certificados e informes</b> de dominio y libre deuda, y la cancelación de una hipoteca si hubiera.</li>
                    </ul>
                    <p className='incM'>Según tu caso pueden sumarse impuestos nacionales y deudas de expensas o impuestos del inmueble. Consultalo con tu escribano o contador.</p>
                </div>
                <details className='adj'>
                    <summary>Ajustar porcentajes</summary>
                    <div className='f2'>
                        <Field id='v_com' label='Comisión (%)' value={com} onChange={setCom} step='0.25' />
                        <Field id='v_sel' label='Sellos del vendedor (%)' value={sel} onChange={setSel} step='0.05' />
                    </div>
                    <Field id='v_otr' label='Certificados y otros gastos (%)' value={otr} onChange={setOtr} step='0.25' />
                </details>
            </div>
            <Result
                label='Te quedaría, aproximadamente'
                big={usd(p - g)}
                sub={'Los gastos son aproximadamente el ' + pct(p ? (g / p) * 100 : 0) + ' del precio'}
                rows={[
                    { label: 'Precio de venta', value: usd(p) },
                    { label: 'Comisión inmobiliaria con IVA', value: '- ' + usd(c) },
                    { label: 'Sellos del vendedor', value: '- ' + usd(s) },
                    { label: 'Certificados y otros gastos', value: '- ' + usd(o) },
                    { label: 'Te queda', value: usd(p - g), total: true },
                ]}
            />
        </div>
    );
};

/* ---------- Alquilar ---------- */
const Alquiler: React.FC = () => {
    const [precio, setPrecio] = useState('120000');
    const [alq, setAlq] = useState('600');
    const [exp, setExp] = useState('0');
    const [imp, setImp] = useState('400');
    const [vac, setVac] = useState('1');
    const [tasa, setTasa] = useState('4');

    const p = num(precio);
    const m = num(alq);
    const v = Math.min(12, num(vac));
    const bruto = m * (12 - v);
    const neto = bruto - num(exp) * 12 - num(imp);
    const rend = p ? (neto / p) * 100 : 0;
    const anios = neto > 0 ? p / neto : 0;
    const alt = (p * num(tasa)) / 100;

    return (
        <div className='calc'>
            <div className='calcForm'>
                <h3 className='calcH'>Cuánto rinde un alquiler</h3>
                <p className='calcP'>Con el precio y el alquiler mensual, ves cuánto te queda por año y en cuántos años se repaga.</p>
                <div className='f2'>
                    <Field id='a_precio' label='Precio (USD)' value={precio} onChange={setPrecio} step='1000' />
                    <Field id='a_alq' label='Alquiler mensual (USD)' value={alq} onChange={setAlq} step='25' />
                </div>
                <div className='inc'>
                    <p className='incT'>Qué se descuenta del alquiler</p>
                    <ul>
                        <li><b>Expensas</b> que paga el dueño y no el inquilino.</li>
                        <li><b>Impuestos y seguros</b> del inmueble, por año.</li>
                        <li><b>Meses sin alquilar</b>, entre un inquilino y otro.</li>
                    </ul>
                    <p className='incM'>No incluye la comisión de intermediación, el mantenimiento ni el impuesto a las ganancias sobre el alquiler.</p>
                </div>
                <details className='adj'>
                    <summary>Ajustar gastos</summary>
                    <div className='f2'>
                        <Field id='a_exp' label='Expensas del dueño (USD por mes)' value={exp} onChange={setExp} step='10' />
                        <Field id='a_imp' label='Impuestos y seguros (USD por año)' value={imp} onChange={setImp} step='50' />
                    </div>
                    <div className='f2'>
                        <Field id='a_vac' label='Meses sin alquilar por año' value={vac} onChange={setVac} step='0.5' max='12' />
                        <Field id='a_tasa' label='Tasa para comparar (% anual)' value={tasa} onChange={setTasa} step='0.25' />
                    </div>
                </details>
            </div>
            <Result
                label='Renta neta anual sobre el precio'
                big={pct(rend)}
                sub={neto > 0 ? 'Se repaga en unos ' + decimal(anios, 1) + ' años, sin contar cambios de precio' : 'Con estos números el alquiler no cubre los gastos'}
                rows={[
                    { label: 'Alquiler cobrado en el año', value: usd(bruto) },
                    { label: 'Expensas del dueño', value: '- ' + usd(num(exp) * 12) },
                    { label: 'Impuestos y seguros', value: '- ' + usd(num(imp)) },
                    { label: 'Renta neta por año', value: usd(neto), total: true },
                    { label: 'Con una tasa de ' + pct(num(tasa)) + ' tendrías', value: usd(alt) },
                ]}
            />
        </div>
    );
};

/* ---------- Sección ---------- */
const TABS: { id: Tab; label: string }[] = [
    { id: 'compra', label: 'Comprar' },
    { id: 'venta', label: 'Vender' },
    { id: 'alquiler', label: 'Alquilar' },
];

const Herramientas: React.FC = () => {
    const [tab, setTab] = useState<Tab>('compra');

    return (
        <section className='band bandWhite blush themeGold tools' id='herramientas'>
            <div className='wrap'>
                <h2 className='h2'>Calculadoras inmobiliarias</h2>
                <p className='lead'>
                    Una estimación rápida para la Ciudad de Buenos Aires: cuánto necesitás para comprar, cuánto te queda al vender y cuánto rinde un alquiler.
                </p>

                <div className='tabs' role='tablist' aria-label='Calculadoras inmobiliarias'>
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            type='button'
                            role='tab'
                            id={'tab-' + t.id}
                            aria-selected={tab === t.id}
                            aria-controls={'panel-' + t.id}
                            className={tab === t.id ? 'tab is-on' : 'tab'}
                            onClick={() => setTab(t.id)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <div role='tabpanel' id='panel-compra' aria-labelledby='tab-compra' hidden={tab !== 'compra'}><Compra /></div>
                <div role='tabpanel' id='panel-venta' aria-labelledby='tab-venta' hidden={tab !== 'venta'}><Venta /></div>
                <div role='tabpanel' id='panel-alquiler' aria-labelledby='tab-alquiler' hidden={tab !== 'alquiler'}><Alquiler /></div>

                <div className='toolsNote'>
                    <p>
                        Es una estimación para operaciones en la Ciudad de Buenos Aires. Los porcentajes se pueden ajustar y cada operación puede variar.
                        No es una recomendación ni un rendimiento garantizado. Confirmá los datos con tu escribano o contador.
                    </p>
                </div>

                <div className='toolsCta'>
                    <div>
                        <h3 className='toolsCtaT'>¿Lo revisamos juntos?</h3>
                        <p className='toolsCtaP'>Carolina Galante, asesora inmobiliaria matriculada, te ayuda a ajustar estos números a tu caso.</p>
                    </div>
                    <div className='toolsCtaBtns'>
                        <a href={waRe('Hola JCG Real Estate, usé las calculadoras inmobiliarias de la web')} target='_blank' rel='noopener noreferrer' className='btn btnRed'>Escribir por WhatsApp</a>
                        <a href={MAIL} className='btn btnLineInk'>Enviar un mail</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Herramientas;
