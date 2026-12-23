const path = require('path');
const buildTicketsExcelWorkbook = require('./buildTicketsExcelWorkbook');

// carpeta de red donde se deja la copia diaria del excel de soportes (pedido
// del usuario). es un path de Windows (UNC), asi que esto solo funciona
// corriendo en un servidor Windows con acceso a ese recurso compartido - si
// el server de produccion cambia, hay que actualizar esta constante
const DESTINO_DIARIO = '\\\\fs1-ba\\SISTEMAS SOFTWARE\\BASE DE SOPORTES - DIARIO';

function nombreArchivoDeHoy() {
    const hoy = new Date();
    const dd = String(hoy.getDate()).padStart(2, '0');
    const mm = String(hoy.getMonth() + 1).padStart(2, '0');
    const yyyy = hoy.getFullYear();
    return `tickets ${dd}${mm}${yyyy}.xlsx`;
}

// genera el excel de soportes y lo deja en la carpeta de red, pensada para
// correr sola todos los dias via cron (ver app.js). no relanza el error:
// si un dia falla (ej. el recurso de red no esta disponible), que quede en
// el log y se intente de nuevo al otro dia, sin tirar abajo el proceso
const exportDailyTicketsExcel = async () => {
    try {
        const workbook = await buildTicketsExcelWorkbook();
        const destino = path.join(DESTINO_DIARIO, nombreArchivoDeHoy());
        await workbook.xlsx.writeFile(destino);
        console.log('Excel diario de soportes generado en', destino);
    } catch (error) {
        console.error('Error al generar el excel diario de soportes:', error.message);
    }
};

module.exports = exportDailyTicketsExcel;
