const Excel = require('exceljs');
const { Ticket, User, Sector, Salepoint } = require('../../bd');
const getSuperiorNameForUser = require('./getSuperiorNameForUser');

// createdAt/updatedAt/startdate/finishdate vienen como Date; randomdate y
// estimatedfinishdate vienen como string "YYYY-MM-DD" (son DATEONLY) - esta
// funcion deja todas en el mismo formato dd-mm-aaaa sin horario, parseando
// el string directo para evitar que se corra un dia por zona horaria
function formatFechaDDMMAAAA(value) {
    if (!value) return '';
    if (typeof value === 'string') {
        const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (!match) return value;
        const [, yyyy, mm, dd] = match;
        return `${dd}-${mm}-${yyyy}`;
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const yyyy = date.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
}

// arma el workbook de ExcelJS con todos los soportes. la usan tanto la ruta
// /download-tickets-excel (descarga manual desde el Navbar) como el cron
// diario (exportDailyTicketsExcel.js), asi las dos quedan con las mismas
// columnas siempre
const buildTicketsExcelWorkbook = async () => {
    const tickets = await Ticket.findAll({
        include: {
            model: User,
            as: 'user',
            include: [
                { model: Sector, as: 'sectors', through: { attributes: [] } },
                { model: Salepoint, as: 'salepoints', through: { attributes: [] } },
            ],
        },
        order: [['id', 'ASC']],
    });

    const workbook = new Excel.Workbook();
    const worksheet = workbook.addWorksheet('Tickets');

    worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Estado', key: 'state', width: 20 },
        { header: 'Desarrollador', key: 'worker', width: 20 },
        { header: 'Titulo', key: 'subject', width: 20 },
        { header: 'Detalle', key: 'detail', width: 50 },
        { header: 'Respuesta', key: 'answer', width: 50 },
        { header: 'Creado', key: 'createdAt', width: 20 },
        { header: 'Asignado', key: 'randomdate', width: 20 },
        { header: 'Comienzo', key: 'startdate', width: 20 },
        { header: 'Completado', key: 'finishdate', width: 20 },
        { header: 'Terminado', key: 'updatedAt', width: 20 },
        { header: 'Fecha estimada de finalización', key: 'estimatedfinishdate', width: 25 },

        { header: 'Usuario', key: 'username', width: 20 },
        { header: 'Sector', key: 'sectorname', width: 20 },
        { header: 'Punto de Venta', key: 'salepoint', width: 20 },
        { header: 'Superior', key: 'superior', width: 25 },
    ];

    // el superior se calcula una sola vez por usuario (no por ticket) para
    // no repetir la misma consulta decenas de veces si el mismo usuario
    // creo varios tickets
    const superiorPorUsuario = {};
    for (const ticket of tickets) {
        const userId = ticket.user ? ticket.user.id : null;
        if (userId && !(userId in superiorPorUsuario)) {
            superiorPorUsuario[userId] = await getSuperiorNameForUser(userId);
        }
    }

    tickets.forEach(ticket => {
        worksheet.addRow({
            id: ticket.id,
            state: ticket.state,
            worker: ticket.worker,
            subject: ticket.subject,
            detail: ticket.detail,
            answer: ticket.answer,
            createdAt: formatFechaDDMMAAAA(ticket.createdAt),
            randomdate: formatFechaDDMMAAAA(ticket.randomdate),
            startdate: formatFechaDDMMAAAA(ticket.startdate),
            finishdate: formatFechaDDMMAAAA(ticket.finishdate),
            updatedAt: formatFechaDDMMAAAA(ticket.updatedAt),
            estimatedfinishdate: formatFechaDDMMAAAA(ticket.estimatedfinishdate),
            username: ticket.user ? ticket.user.username : 'Usuario no disponible',
            sectorname: ticket.user && ticket.user.sectors && ticket.user.sectors.length > 0 ? ticket.user.sectors.map(s => s.sectorname).join(', ') : 'Sector no disponible',
            salepoint: ticket.user && ticket.user.salepoints && ticket.user.salepoints.length > 0 ? ticket.user.salepoints.map(sp => sp.salepoint).join(', ') : 'Punto de venta no disponible',
            superior: ticket.user ? (superiorPorUsuario[ticket.user.id] || 'Sin superior') : 'Sin superior',
        });
    });

    return workbook;
};

module.exports = buildTicketsExcelWorkbook;
