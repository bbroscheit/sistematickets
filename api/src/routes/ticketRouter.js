// el router mas grande de la app: todas las rutas de soportes (listados
// por estado/sector/sucursal/worker, alta, cambios de estado, los mails de
// cada paso del circuito, estadisticas y la exportacion a excel al final
// del archivo)
const ticketRouter = require('express').Router()
const { format, parseISO, isDate } = require ('date-fns');
const fs = require('fs');
const path = require('path');
const getAllTicket = require('./controllers/getAllTicket');
const getAllTicketUnfinished = require('./controllers/getAllTicketUnfinished')
const getTicketsDesarrollo = require('./controllers/getTicketDesarrollo');
const getTicketsDesarrollo2 = require('./controllers/getTicketDesarrollo2'); // a pesar del nombre, trae los tickets en estado "Informacion"
const getTicketCompletado = require('./controllers/getTicketCompletado');
const getTicketsAsignados = require('./controllers/getTicketAsignados')
const getTicketsGenerados = require('./controllers/getTicketGenerado');
const getTicketDeveloperView = require('./controllers/getTicketDeveloperView');
const getInformacionGeneral = require('./controllers/getInformacionGeneral');
const getInformacionWorker = require('./controllers/getInformacionWorker');
const getInformacionUsuario = require('./controllers/getInformacionUsuario');
const getInformacionTodosWorkers = require('./controllers/getInformacionTodosWorkers');
const getInformacionTodosUsuarios = require('./controllers/getInformacionTodosUsuarios');
const getSoportesPorSucursal = require('./controllers/getSoportesPorSucursal');
const getTicketsPorSucursalEstado = require('./controllers/getTicketsPorSucursalEstado');
const postTicket = require('./controllers/postTicket');
const updateTicket = require('./controllers/updateTicket');
const getTicketTerminado = require('./controllers/getTicketTerminado');
const getTicketDetail = require('./controllers/getTicketDetail');
const assigmentAcepted = require('./controllers/assigmentAcepted')
const updateAssignment = require('./controllers/updateAssignment');
const updateSolutionTicket = require('./controllers/updateSolutionTicket');
const updateInfoTicket = require('./controllers/updateInfoTicket');
const updateInfoTicketByUser = require('./controllers/updateInfoTicketByUser');
const updateCloseTicket = require('./controllers/updateCloseTicket');
const uploadFiles = require('./middlewares/uploadFiles');
const sendEmail = require('./helpers/sendEmail');
const sendEmailWorkerAssigment = require('./helpers/sendEmailWorkerAssigment')
const sendEmailWorkerAceptAssigment = require('./helpers/sendEmailWorkerAceptAssigment')
const sendEmailInfoToWorker = require('./helpers/sendEmailInfoToWorker');
const sendEmailInfoToUser = require ('./helpers/sendEmailInfoToUser')
const sendEmailUserComplete = require('./helpers/sendEmailUserComplete')
const sendEmailWorkerFinish = require( './helpers/sendEmailWorkerFinish')
const sendEmailUserFinish = require('./helpers/sendEmailUserFinish')
const sendEmailNewTicket = require('./helpers/sendEmailNewTicket');
const sendEmailAdvertisement = require('./helpers/sendEmailAdvertisement')
const sendEmailManagerNewTicket = require('./helpers/sendEmailManagerNewTicket')
const sendEmailManagerComplete = require('./helpers/sendEmailManagerComplete')
const getManagersForUser = require('./helpers/getManagersForUser')
const getTicketsPendientes24 = require('./controllers/getTicketsPendientes24')
const getTicketByWorker = require('./controllers/getTicketByWorker')
const getTicketByWorkerId = require('./controllers/getTicketByWorkerId')
const getTicketByUsuarioId = require('./controllers/getTicketByUsuarioId')
const updatePriority = require('./controllers/updatePriority')
const getPriority = require('./controllers/getPriority');
const getTicketsBySubject = require('./helpers/getTicketBySubject');
const getUserByName = require('./helpers/getUserByName');
const getworkerByName = require('./helpers/getWorkerByName')
const getUserEmailByTicketID = require('./helpers/getUserEmailByTicketID')
const getDetailWithoutQuestion = require('./helpers/getDetailWithoutQuestion')
const getLastQuestion = require('./helpers/getLastQuestion')
const getDetailOnly = require('./helpers/getOnlyDetail');
const getTicketDeveloperCard = require('./controllers/getTicketDeveloperCard');
const getTicketSupervisorView = require('./controllers/getTicketSupervisorView')
const getTicketSupervisorCard = require('./controllers/getTicketSupervisorCard')
const getTicketByUser = require('./controllers/getTicketByUser')
const getTicketBySalepoint = require('./controllers/getTicketBySalepoint')
const reassigmentAcepted = require('./controllers/reassigmentAcepted')
const getTicketSupervisorCardGeneral = require('./controllers/getTicketSupervisorCardGeneral')
const getTicketSupervisorCardGeneralGerencia = require('./controllers/getTicketSupervisorCardGeneralGerencia')
const postTicketAndDesarrollo = require('./controllers/postTicketAndDesarrollo')
const getTicketsUnfinishedByUser = require('./controllers/getTicketUnfinishedByUser')
const getSuperiorNameForUser = require('./helpers/getSuperiorNameForUser')
const sendNotificationPush = require('./controllers/sendNotificacionPush');
const Excel = require('exceljs');
const { Ticket, User, Sector, Salepoint } = require('../bd');



ticketRouter.get( '/ticket' , async ( req, res ) => {
    try {
        let allTicket = await getAllTicket();
        allTicket ? res.status(200).json(allTicket) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get tickets" , e.message)
    }
})

ticketRouter.get( '/ticketUnfinished' , async ( req, res ) => {
    try {
        let allTicket = await getAllTicketUnfinished();
        allTicket ? res.status(200).json(allTicket) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get tickets" , e.message)
    }
})

ticketRouter.get("/newTicketUnfinished/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const tickets = await getTicketsUnfinishedByUser(userId);
    res.status(200).json(tickets);
  } catch (e) {
    console.log("error en ruta get tickets", e.message);
    res.status(500).json({ error: e.message });
  }
});

ticketRouter.get( '/ticketDeveloperView' , async ( req, res ) => {
    try {
        let allTicket = await getTicketDeveloperView();
        allTicket ? res.status(200).json(allTicket) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta getTicketDeveloperView" , e.message)
    }
})

ticketRouter.get( '/ticketSupervisorView' , async ( req, res ) => {
    try {
        let allTicket = await getTicketSupervisorView();
        allTicket ? res.status(200).json(allTicket) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta getTicketSupervisorView" , e.message)
    }
})

ticketRouter.get("/ticketDetail/:id" , async ( req, res ) => {
    const { id } = req.params
    //console.log("id en router", id)
    try {
        let ticketDetail = await getTicketDetail(id);
        //console.log("ticketDetail en router", ticketDetail)
        ticketDetail ? res.status(200).json(ticketDetail) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketDetail" , e.message)
    }
})

ticketRouter.get( '/ticketGenerados' , async ( req, res ) => {
    try {
        let ticketGenerados = await getTicketsGenerados();
        ticketGenerados ? res.status(200).json(ticketGenerados) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketGenerados" , e.message)
    }
})

ticketRouter.get( '/ticketAsignados' , async ( req, res ) => {
    try {
        let ticketAsignados = await getTicketsAsignados();
        ticketAsignados ? res.status(200).json(ticketAsignados) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketAsignados" , e.message)
    }
})

ticketRouter.get( '/ticketDesarrollo' , async ( req, res ) => {
    try {
        let ticketDesarrollo = await getTicketsDesarrollo();
        ticketDesarrollo ? res.status(200).json(ticketDesarrollo) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketDesarrollo" , e.message)
    }
})

ticketRouter.get( '/ticketDesarrollo2' , async ( req, res ) => {
    try {
        let ticketDesarrollo2 = await getTicketsDesarrollo2();
        ticketDesarrollo2 ? res.status(200).json(ticketDesarrollo2) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketDesarrollo2" , e.message)
    }
})

ticketRouter.get( '/ticketCompletado' , async ( req, res ) => {
    try {
        let ticketCompletado = await getTicketCompletado();
        ticketCompletado ? res.status(200).json(ticketCompletado) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketCompletado" , e.message)
    }
})

ticketRouter.get( '/ticketTerminado' , async ( req, res ) => {
    try {
        let ticketTerminado = await getTicketTerminado();
        ticketTerminado ? res.status(200).json(ticketTerminado) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketTerminado" , e.message)
    }
})

ticketRouter.get( '/ticketsPendientes24' , async ( req, res ) => {
    
    try {
        let ticketPendiente = await getTicketsPendientes24();
        ticketPendiente ? res.status(200).json(ticketPendiente) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketPendiente24" , e.message)
    }
})

// esta ruta no sirve hoy: getPriority tiene el return comentado, asi que
// "prioridades" siempre es undefined y cae siempre al 400
ticketRouter.get( '/priority' , async ( req, res ) => {
    console.log("entre en la ruta de prioridad")
    try {
        let prioridades = await getPriority();
        prioridades ? res.status(200).json(prioridades) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get prioridades" , e.message)
    }
})

ticketRouter.get( '/ticketsByWorker' , async ( req, res ) => {
    const workerName = req.query.worker
    
    try {
        let tickets = await getTicketByWorker(workerName);
        tickets ? res.status(200).json(tickets) : res.status(400).json({ state:"failure" })
    } catch (e) {
        console.log( "error en ruta get ticketsByWorker" , e.message)
    }
})

ticketRouter.get( '/ticketsBySalepoint' , async ( req, res ) => {
    const salepoint = req.query.salepoint
    
    try {
        let tickets = await getTicketBySalepoint(salepoint);
        tickets ? res.status(200).json(tickets) : res.status(400).json({ state:"failure" })
    } catch (e) {
        console.log( "error en ruta get ticketsBySalepoint" , e.message)
    }
})

ticketRouter.get( '/ticketsByUser' , async ( req, res ) => {
    const username = req.query.username
    
    try {
        let tickets = await getTicketByUser(username);
        
        tickets ? res.status(200).json(tickets) : res.status(400).json({ state:"failure" })
    } catch (e) {
        console.log( "error en ruta get ticketsByWorker" , e.message)
    }
})

ticketRouter.get( '/ticketsByWorker/:workerName' , async ( req, res ) => {
    const workerName = req.params.workerName
    
    try {
        let tickets = await getTicketByWorker(workerName);
        tickets ? res.status(200).json(tickets) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta get ticketsByWorker" , e.message)
    }
})

ticketRouter.get( '/ticketsByWorkerId' , async ( req, res ) => {
    const id = req.query.workerId
    
    try {
        let tickets = await getTicketByWorkerId(id);
        tickets ? res.status(200).json(tickets) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta get ticketsByWorkerId" , e.message)
    }
})

ticketRouter.get( '/ticketsByUsuarioId' , async ( req, res ) => {
    const usuarioId = req.query.usuarioId

    try {
        let tickets = await getTicketByUsuarioId(usuarioId);
        tickets ? res.status(200).json(tickets) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta get ticketsByUsuarioId" , e.message)
    }
})

ticketRouter.get( '/ticketDeveloperView/:name' , async ( req, res ) => {
    const workerName = req.params.name
    
    try {
        let tickets = await getTicketDeveloperCard(workerName);
        tickets ? res.status(200).json(tickets) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta get ticketDeveloperView/:name" , e.message)
    }
})

ticketRouter.get( '/ticketSupervisorData' , async ( req, res ) => {
    const supervisorSector = req.query.sector
    //console.log("sector en router", supervisorSector)
    try {
        let tickets = await getTicketSupervisorCard(supervisorSector);
        //console.log("tickets supervisor en router", tickets)
        tickets ? res.status(200).json(tickets) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta get ticketSupervisorData" , e.message)
    }
})

ticketRouter.get( '/ticketSupervisorDataGeneral' , async ( req, res ) => {
    
    
    try {
        let tickets = await getTicketSupervisorCardGeneral();
        tickets ? res.status(200).json(tickets) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta get ticketSupervisorData" , e.message)
    }
})

ticketRouter.get( '/ticketSupervisorDataGeneralGerencia' , async ( req, res ) => {
    
    
    try {
        let tickets = await getTicketSupervisorCardGeneralGerencia();
        tickets ? res.status(200).json(tickets) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta get ticketSupervisorData" , e.message)
    }
})

ticketRouter.get("/informacionGeneral" , async ( req, res ) => {
    
    try {
        let ticketInformacionGeneral = await getInformacionGeneral();
        //console.log("ticketDetail en router", ticketDetail)
        ticketInformacionGeneral ? res.status(200).json(ticketInformacionGeneral) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketInformacionGeneral" , e.message)
    }
})

ticketRouter.get("/soportesPorSucursal" , async ( req, res ) => {

    try {
        let data = await getSoportesPorSucursal();
        data ? res.status(200).json(data) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get soportesPorSucursal" , e.message)
        res.status(500).json({ state: "failure" })
    }
})

ticketRouter.get("/ticketsPorSucursalEstado" , async ( req, res ) => {
    const { salepoint, state } = req.query

    try {
        let data = await getTicketsPorSucursalEstado(salepoint, state);
        data ? res.status(200).json(data) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketsPorSucursalEstado" , e.message)
        res.status(500).json({ state: "failure" })
    }
})

ticketRouter.get("/informacionWorker" , async ( req, res ) => {
    const { id } = req.query

    try {
        let ticketInformacionWorker = await getInformacionWorker(id);
        //console.log("ticketDetail en router", ticketDetail)
        ticketInformacionWorker ? res.status(200).json(ticketInformacionWorker) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketInformacionWorker" , e.message)
    }
})

ticketRouter.get("/informacionUsuario" , async ( req, res ) => {
    const { user } = req.query

    try {
        let ticketInformacionUsuario = await getInformacionUsuario(user);
        ticketInformacionUsuario ? res.status(200).json(ticketInformacionUsuario) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta get ticketInformacionUsuario" , e.message)
    }
})

ticketRouter.get("/informacionTodosWorkers", async (req, res) => {
    try {
        let data = await getInformacionTodosWorkers();
        data ? res.status(200).json(data) : res.status(400).send("failure");
    } catch (e) {
        console.log("error en ruta get informacionTodosWorkers", e.message);
    }
});

ticketRouter.get("/informacionTodosUsuarios", async (req, res) => {
    try {
        let data = await getInformacionTodosUsuarios();
        data ? res.status(200).json(data) : res.status(400).send("failure");
    } catch (e) {
        console.log("error en ruta get informacionTodosUsuarios", e.message);
    }
});

ticketRouter.post( '/ticket', uploadFiles() , async ( req, res ) => {
    const { state, worker, subject, detail, answer = "Sin resolución", userresolved, user } = req.body;
    
    try {
         
        let newTicket = await postTicket(state, worker, subject, detail, answer, userresolved, user, req.files);  
        //newTicket ? res.status(200).json({state: "success"}) : res.status(404).json({state: "failure"})
        if(newTicket){
            //sendNotificationPush()
            res.status(200).json({state: "success"})
        }else{
            res.status(404).json({state: "failure"})
        }
    } catch (e) {
        console.log ( "error en ruta post ticket" , e.message)
    }
})

ticketRouter.post( '/ticketanddesarrollo', uploadFiles() , async ( req, res ) => {
    const { state, worker, subject, detail, answer = "Sin resolución", userresolved, user, desarrolloInput } = req.body;
    const desarrolloId = parseInt(JSON.parse(desarrolloInput), 10);
    //console.log("recibo", req.body , desarrolloId)

    try {
         
        let newTicket = await postTicketAndDesarrollo(state, worker, subject, detail, answer, userresolved, user, desarrolloId, req.files);  
        //newTicket ? res.status(200).json({state: "success"}) : res.status(404).json({state: "failure"})
        if(newTicket){
            //sendNotificationPush()
            res.status(200).json({state: "success"})
        }else{
            res.status(404).json({state: "failure"})
        }
    } catch (e) {
        console.log ( "error en ruta post ticket" , e.message)
    }
})

ticketRouter.put( '/ticket' , async ( req, res ) => {
    const { id } = req.query
    const { state, worker, subject, detail, created, startdate, finishdate, randomdate, username } = req.body

    try {
        let updatedTicket = await updateTicket(id,state, worker, subject, detail, created, startdate, finishdate, randomdate, username)
        updatedTicket ? res.status(200).send("sucess") : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta put ticket" , e.message)
    }

})

ticketRouter.put( '/updateAssignment/:id' , async ( req, res ) => {
    const { id } = req.params
    const { name } = req.body

    
    try {
        let updatedTicket = await updateAssignment(id , name)
        updatedTicket ? res.status(200).json({state: "success"}) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta put updateAssignment" , e.message)
        res.status(500).json({ state: "failure" })
    }

})

ticketRouter.put( '/updatereassignment/:id' , async ( req, res ) => {
    const { id } = req.params
    const { name } = req.body
    const { description } = req.body
    
    try {
        let updatedTicket = await reassigmentAcepted(id , name, description)
        updatedTicket ? res.status(200).json({state: "success"}) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta put /updatereassignment/:id" , e.message)
        res.status(500).json({ state: "failure" })
    }

})

ticketRouter.put( '/priorityAssigment/:id' , async ( req, res ) => {
    const { id } = req.params
    const { state } = req.body

    try {
        let updatedTicket = await updatePriority(id , state)
        updatedTicket ? res.status(200).send("sucess") : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta put updatePriority" , e.message)
    }

})

ticketRouter.put( '/ticketAssignment/:id' , async ( req, res ) => {
    const { id } = req.params
    const { estimatedfinishdate } = req.body

    try {
        let acepted = await assigmentAcepted(id, estimatedfinishdate)
        acepted ? res.status(200).json({state: "success"}) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta put assigmentAcepted" , e.message)
    }

})

ticketRouter.post( '/updateSolutionTicket/:id' , uploadFiles(), async ( req, res ) => {
    const { id } = req.params
    const { solution } = req.body
    
    try {
        let updatedTicket = await updateSolutionTicket(id , solution, req.files)
        updatedTicket ? res.status(200).json({state: "success"}) : res.status(400).json({ state : "failure"})
    } catch (e) {
        console.log( "error en ruta put updateSolutionTicket" , e.message)
    }
})

ticketRouter.post( '/updateInfoTicket/:id' , uploadFiles(), async ( req, res ) => {
    const { id } = req.params
    const { info } = req.body
    
    try {
        let updatedTicket = await updateInfoTicket(id , info, req.files)
        console.log("updatedInfoTicket", updatedTicket)
        updatedTicket ? res.status(200).json({state: "success"}) : res.status(400).json({state:"failure"})
    } catch (e) {
        console.log( "error en ruta post updateInfoTicket" , e.message)
    }

})

ticketRouter.post( '/updateInfoTicketByUser/:id' , uploadFiles(), async ( req, res ) => {
    const { id } = req.params
    const { answer, firstname, lastname } = req.body
    
    try {
        let updatedTicket = await updateInfoTicketByUser(id , answer, firstname, lastname, req.files)
        console.log("updatedInfoTicketByUser", updatedTicket)
        updatedTicket ? res.status(200).json({state: "success"}) : res.status(400).json({ state : "failure"})
    } catch (e) {
        console.log( "error en ruta put updateInfoTicket" , e.message)
        res.status(500).json({ state: "failure" })
    }

})

ticketRouter.put( '/updateCloseTicket/:id' , async ( req, res ) => {
    const { id } = req.params
        
    try {
        let updatedTicket = await updateCloseTicket(id)
        updatedTicket ? res.status(200).json({state: "success"}) : res.status(400).send("failure")
    } catch (e) {
        console.log( "error en ruta put updateInfoTicket" , e.message)
    }

})

// de aqui para abajo (hasta el excel) son rutas de notificacion: el
// front las llama por separado DESPUES de que la accion principal (crear/
// asignar/completar/cerrar el ticket) ya se guardo, para no trabar esa
// respuesta esperando a que salgan todos los mails
ticketRouter.post('/sendEmailNewTicket', async (req, res) => {
    const {subject, email} = req.body

    try {
        let findTicket = await getTicketsBySubject(subject)
        await sendEmail( email, findTicket);
        await sendEmailNewTicket(findTicket);

        const managerEmails = await getManagersForUser(findTicket.user);
        for (const managerEmail of managerEmails) {
            await sendEmailManagerNewTicket(findTicket, managerEmail);
        }

        res.send('Emails enviados exitosamente');
    } catch (e) {
        console.log(e.message)
        res.status(500).send('Error al enviar emails');
    }
  });

ticketRouter.post('/sendEmailAssigment', async (req, res) => {
    
    const { idTicket, useremail, worker} = req.body
    
    let ticket = await getTicketDetail(idTicket)
    let workerFind = await getUserByName(worker)
    
    
    try {
        await sendEmailWorkerAssigment( idTicket, ticket, useremail, workerFind);
    } catch (e) {
        console.log(e.message)
    }
    
  
    // Respuesta al cliente
    res.send('Soporte creado exitosamente');
  });

ticketRouter.post('/sendEmailAssigmentUser', async (req, res) => {
    const { idTicket, useremail, worker} = req.body
    
    let ticket = await getTicketDetail(idTicket)
    let workerFind = await getworkerByName(ticket)
    let useremailFind = ""

    if(useremail === ""){
        useremailFind = await getUserEmailByTicketID(idTicket)
    }else{
        useremailFind = useremail
    }

    try {
        await sendEmailWorkerAceptAssigment( ticket, useremailFind, workerFind);
    } catch (e) {
        console.log(e.message)
    }
    
  
    // Respuesta al cliente
    res.send('Soporte creado exitosamente');
  });

ticketRouter.post('/sendEmailComplete', async (req, res) => {
    const { idTicket, useremail, worker, detail, question, answer } = req.body

    try {
        let ticket = await getTicketDetail(idTicket)
        let workerFind = await getworkerByName(ticket)
        let onlyDetail = await getDetailOnly(ticket)

        await sendEmailUserComplete( ticket, useremail, workerFind, onlyDetail );

        const managerEmails = await getManagersForUser(ticket.user);
        for (const managerEmail of managerEmails) {
            await sendEmailManagerComplete(ticket, managerEmail, workerFind, onlyDetail);
        }

        res.send('Soporte completado exitosamente');
    } catch (e) {
        console.log(e.message)
        res.status(500).send('Error al enviar emails');
    }
  });

ticketRouter.post('/sendEmailMoreInfo', async (req, res) => {
    const { idTicket, useremail, worker, detail, question } = req.body
    
    let ticket = await getTicketDetail(idTicket)
    let workerFind = await getworkerByName(ticket)

    try {
        await sendEmailInfoToUser( ticket, useremail, workerFind, detail, question);
    } catch (e) {
        console.log(e.message)
    }
  
    res.send('Soporte creado exitosamente');
});

ticketRouter.post('/sendEmailInfoUser', async (req, res) => {
    const { idTicket, useremail, worker, detail, question, answer } = req.body
    
    let ticket = await getTicketDetail(idTicket)
    let workerFind = await getworkerByName(ticket)
    let detailWithoutQuestion = await getDetailWithoutQuestion(ticket)
    let questionFind = await getLastQuestion(ticket)

    try {
        await sendEmailInfoToWorker( ticket, useremail, workerFind, detailWithoutQuestion, questionFind, answer);
    } catch (e) {
        console.log(e.message)
    }
   
    res.send('Soporte creado exitosamente');
});

ticketRouter.post('/sendEmailCloseTicket', async (req, res) => {
    const { idTicket, useremail, worker, detail, question, answer } = req.body
    
    let ticket = await getTicketDetail(idTicket)
    let workerFind = await getworkerByName(ticket)
    let onlyDetail = await getDetailOnly(ticket)
    

    try {
        await sendEmailUserFinish( ticket, useremail, workerFind, onlyDetail );
        await sendEmailWorkerFinish( ticket, useremail, workerFind, onlyDetail );
        
    } catch (e) {
        console.log(e.message)
    }
   
    res.send('Soporte creado exitosamente');
  });

ticketRouter.post('/sendEmailAdvertisement', async (req, res) => {
    
    const { title, time, user} = req.body

    let workerFind = await getUserByName(user)
    
    
    try {
        await sendEmailAdvertisement( title , time , workerFind);
    } catch (e) {
        console.log(e.message)
    }
    
    // Respuesta al cliente
    res.send('Soporte creado exitosamente');
  });

// createdAt/updatedAt/startdate/finishdate vienen como Date; randomdate viene
// como string "YYYY-MM-DD" (es DATEONLY) - esta funcion deja todas en el mismo
// formato dd-mm-aaaa sin horario, parseando el string directo para evitar que
// se corra un dia por zona horaria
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

ticketRouter.get('/download-tickets-excel', async (req, res) => {
    try {
        // Obtener todos los tickets de la base de datos
        const tickets = await Ticket.findAll({
                include: {
                    model: User,
                    as: 'user',
                    include: [
                        { model: Sector, as: 'sectors', through: { attributes: [] } },
                        { model: Salepoint, as: 'salepoints', through: { attributes: [] } },
                    ],
                },
                order: [['id', 'ASC']]
                });

        // Crear un nuevo workbook de Excel
        const workbook = new Excel.Workbook();
        const worksheet = workbook.addWorksheet('Tickets');

        // Definir encabezados de columna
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
            { header: 'Sector', key: 'sectorname', width: 20 }, // Agregar columna para el nombre del sector
            { header: 'Punto de Venta', key: 'salepoint', width: 20 }, // Agregar columna para el nombre del sector
            { header: 'Superior', key: 'superior', width: 25 },
            // Agregar más columnas según las propiedades de Ticket que desees incluir en el Excel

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

        // Agregar filas para cada ticket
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
                // Agregar más propiedades según las que quieras incluir en el Excel
                username: ticket.user ? ticket.user.username : 'Usuario no disponible', // Obtener el nombre de usuario del ticket
                sectorname: ticket.user && ticket.user.sectors && ticket.user.sectors.length > 0 ? ticket.user.sectors.map(s => s.sectorname).join(', ') : 'Sector no disponible', // un usuario puede tener varios sectores
                salepoint: ticket.user && ticket.user.salepoints && ticket.user.salepoints.length > 0 ? ticket.user.salepoints.map(sp => sp.salepoint).join(', ') : 'Punto de venta no disponible', // y varias sucursales
                superior: ticket.user ? (superiorPorUsuario[ticket.user.id] || 'Sin superior') : 'Sin superior',
            });
        });

        // Escribir el workbook en un stream
        const stream = await workbook.xlsx.writeBuffer();

        // Configurar encabezados para la respuesta
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=tickets.xlsx');

        // Enviar el archivo Excel como respuesta
        res.send(stream);
    } catch (error) {
        console.error('Error al generar el archivo Excel:', error);
        res.status(500).send('Error al generar el archivo Excel');
    }
    
});



module.exports = ticketRouter;