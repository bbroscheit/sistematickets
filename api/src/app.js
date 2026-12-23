// server express activo (http) - lo levanta index.js. acá se cargan
// todos los routers y el middleware de cors/logging a mano (no se usa el
// paquete "cors", se pone el header directo)
const express = require ('express');
const cookieParser = require('cookie-parser');
const bodyParser = require ('body-parser');
const morgan = require('morgan');
const cron = require('node-cron');

require('./bd.js')

// se cargan las rutas 
const sectorRouter = require ('../src/routes/sectorRouter.js')
const salepointRouter = require('../src/routes/salepointRouter.js')
const userRouter = require('../src/routes/userRouter.js')
const ticketRouter = require('../src/routes/ticketRouter.js')
const faqRouter = require('../src/routes/faqRouter.js')
const projectRouter = require('../src/routes/projectRouter.js')
const userstoriesRouter = require('../src/routes/userstoriesRouter.js')
const taskRouter = require('../src/routes/taskRouter.js')
const scheduleRouter = require('../src/routes/scheduleRouter.js')
const downloadRouter = require('../src/routes/downloadRouter.js');
const gpRequestRouter = require('../src/routes/gpRequestRouter.js')
const proveedorRouter = require('../src/routes/proveedorRouter.js');
const suscriptionRouter = require('../src/routes/suscriptionRouter.js')
const capacitationRouter = require('../src/routes/capacitationRouter.js')
const platformRouter = require('../src/routes/platformRouter.js')
const desarrolloRouter = require('../src/routes/desarrolloRouter.js');
const roleRouter = require('../src/routes/roleRouter.js');
const exportDailyTicketsExcel = require('./routes/helpers/exportDailyTicketsExcel.js');


// const closeTicketByTime = require('./routes/helpers/closeTicketByTime.js');



// usamos cron para marcar cuando queremos que se ejecute la tarea programada
// cron.schedule('0 10 * * *', () => {
//     console.log('Ejecutando tarea programada todos los dias a las 7 de la mañana');
//     closeTicketByTime();
//   });

// genera el excel de soportes y lo deja en la carpeta de red todos los dias
// a las 8am (pedido del usuario, ver exportDailyTicketsExcel.js)
cron.schedule('0 8 * * *', () => {
    console.log('Ejecutando tarea programada: excel diario de soportes a las 8 de la mañana');
    exportDailyTicketsExcel();
});


const server = express();
server.name = 'API';

server.use(bodyParser.urlencoded({ extended:true, limit: '50mb'}));
server.use(bodyParser.json({limit: '50mb'}));
server.use(cookieParser());
server.use(morgan('dev'))
server.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Cache-Control', 'no-store');
    console.log(`Solicitud recibida: ${req.method} ${req.url}`);

    if (req.method === 'OPTIONS') {
        console.log('Respondiendo a solicitud OPTIONS');
        res.sendStatus(200);
    } else {
        next();
    }
});


// llamamos a los diferentes Routers
server.use('/' , sectorRouter);
server.use('/' , salepointRouter); 
server.use('/' , userRouter);
server.use('/' , ticketRouter);
server.use('/' , faqRouter);
server.use('/', projectRouter);
server.use('/', userstoriesRouter);
server.use('/', taskRouter);
server.use('/', scheduleRouter);
server.use('/' , downloadRouter);
server.use('/' , gpRequestRouter);
server.use('/' , proveedorRouter);
server.use('/' , suscriptionRouter);
server.use('/', capacitationRouter);
server.use('/', platformRouter);
server.use('/', desarrolloRouter);
server.use('/', roleRouter);

server.use((err,req,res,next) => {
    const status = err.status || 500;
    const message = err.message || err;
    console.log(err);
    res.status (status).send(message)
})

module.exports = server;

