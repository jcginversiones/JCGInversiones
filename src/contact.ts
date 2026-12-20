// Datos de contacto en un solo lugar. Para cambiar un número o el mail, se edita acá.
export const WA_INVERSIONES = '5491169787999'; // JCG Inversiones: +54 9 11 6978-7999
export const WA_REAL_ESTATE = '5491154844105'; // JCG Real Estate: +54 9 11 5484-4105
export const MAIL = 'mailto:juancg00ginversiones@gmail.com?subject=Consulta%20desde%20Web';

export const waInv = (texto = 'Hola JCG Inversiones, quiero hacer una consulta') =>
    `https://wa.me/${WA_INVERSIONES}?text=${encodeURIComponent(texto)}`;
export const waRe = (texto = 'Hola JCG Real Estate, quiero hacer una consulta') =>
    `https://wa.me/${WA_REAL_ESTATE}?text=${encodeURIComponent(texto)}`;
