import * as React from "react";
import Link from "next/link";
import mainStyles from "../styles/Home.module.css";
import styles from "../modules/Navbar.module.css";
import { useRouter } from "next/router";
import { styled, alpha, useTheme } from "@mui/material/styles";
import MuiAppBar from "@mui/material/AppBar";
import MuiDrawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Badge from "@mui/material/Badge";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import AccountCircleSharpIcon from '@mui/icons-material/AccountCircleSharp';
import CircleNotificationsRoundedIcon from "@mui/icons-material/CircleNotificationsRounded";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";
import ExitToAppRoundedIcon from "@mui/icons-material/ExitToAppRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import CreateNewFolderRoundedIcon from "@mui/icons-material/CreateNewFolderRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";
import InputRoundedIcon from "@mui/icons-material/InputRounded";
import LiveHelpRoundedIcon from "@mui/icons-material/LiveHelpRounded";
import FindInPageRoundedIcon from "@mui/icons-material/FindInPageRounded";
import LeaderboardRoundedIcon from "@mui/icons-material/LeaderboardRounded";
import MoreIcon from "@mui/icons-material/MoreVert";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import { Tooltip } from "@mui/material";
import HeadsetMicRoundedIcon from '@mui/icons-material/HeadsetMicRounded';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import PostAddRoundedIcon from '@mui/icons-material/PostAddRounded';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';

const drawerWidth = 250; // dice cuan ancho es el menu cuando se despliega

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(0)})`, // tamaño de la navbar en tamaño celular
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

// el menu principal, se monta una vez por Layout.js en todas las paginas
// (salvo "/"). el contenido de la lista cambia segun sector/rol del usuario
// logueado (mas abajo hay varias ramas por sector: Mesa de Ayuda, Sistemas,
// rol empleado vs el resto, etc)
export default function PrimarySearchAppBar() {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);
  const [user, setUser] = React.useState(null);
  const [login, setLogin] = React.useState(0);
  // lista de usernames hardcodeada para mostrar el menu de Proyectos a
  // gente que es "gerente" de hecho pero no tiene marcado isprojectmanager/
  // isprojectworker en la base (ver uso mas abajo)
  let usersGerentes = [
    "Gparente",
    "Fañaños",
    "Vrobles",
    "Nsueiro",
    "Ggranetto",
    "Rgonzalez"
  ]

  // mismo patron que usersGerentes pero para quien ve el menu de Agenda
  let usersAlmanaque = [
    "Lalvarez",
    "Fañaños",
    "Gcurcio",
    "Sgil",
    "Vgonzalez",
    "Rgonzalez",
    "Ggranetto",
    "Diuliani",
    "Gjulian",
    "Alucio",
    "Cluque",
    "Mmoreyra",
    "Anebbia",
    "Mnebbia",
    "Gparente",
    "Sparente",
    "Spicarella",
    "Hprezioso",
    "Pranieri",
    "Vrobles",
    "Erodriguez",
    "Lrosas",
    "Dsoro",
    "Asuarez",
    "Nsueiro",
    "Pzuberec",
    "Bbroscheit",
    "Cbornetto",
    "Mmaritato",
    "Cchiarelli",
    "Gcruz"
    
  ]
 

  React.useEffect(() => {
    let userLogin = JSON.parse(localStorage.getItem("user"));
    userLogin ? setUser(userLogin) : null;
    userLogin ? setLogin(1) : setLogin(0);
  }, []);

  // el sector "Mesa de Ayuda" es quien administra usuarios (distinto de Sistemas);
  // se resuelve el id dinámicamente porque puede variar entre entornos
  const [mesaDeAyudaSectorId, setMesaDeAyudaSectorId] = React.useState(null);
  // "Sistemas" tambien necesita acceso a la vista de soportes (NewTicketSupervisorV2),
  // ya que ahi ven los tickets que tienen asignados como worker
  const [sistemasSectorId, setSistemasSectorId] = React.useState(null);

  React.useEffect(() => {
    fetch(`http://${process.env.NEXT_PUBLIC_LOCALHOST}:3001/sector`)
      .then((res) => res.json())
      .then((data) => {
        const mesaDeAyuda = data.find((s) => s.sectorname === "Mesa de Ayuda");
        if (mesaDeAyuda) setMesaDeAyudaSectorId(mesaDeAyuda.id);
        const sistemas = data.find((s) => s.sectorname === "Sistemas");
        if (sistemas) setSistemasSectorId(sistemas.id);
      })
      .catch(() => {});
  }, []);

  const esMesaDeAyuda =
    user !== null && Array.isArray(user.sector) && mesaDeAyudaSectorId !== null && user.sector.includes(mesaDeAyudaSectorId);
  const esSistemas =
    user !== null && Array.isArray(user.sector) && sistemasSectorId !== null && user.sector.includes(sistemasSectorId);

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const handleDownload = async () => {
    try {
        const response = await fetch(`http://${process.env.NEXT_PUBLIC_LOCALHOST}:3001/download-tickets-excel`);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'tickets.xlsx';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Error al descargar el archivo Excel:', error);
    }
};

  const menuId = "primary-search-account-menu";

  const renderMenu =
    login === 1 ? (
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        id={menuId}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={isMenuOpen}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={(e) => handleLogin(e)}>Desconectar</MenuItem>
      </Menu>
    ) : (
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        id={menuId}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={isMenuOpen}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
        <MenuItem onClick={handleMenuClose}>My account</MenuItem>
      </Menu>
    );

  const mobileMenuId = "primary-search-account-menu-mobile";
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      <MenuItem>
        <IconButton size="large" aria-label="show 0 new mails" color="inherit">
          <Badge badgeContent={0} color="error">
            <CalendarMonthRoundedIcon />
          </Badge>
        </IconButton>
        <p>Messages</p>
      </MenuItem>
      <MenuItem onClick={(e) => router.push(`/helpDesk/Principal`)}>
        <IconButton
          size="large"
          aria-label="show 0 new notifications"
          color="inherit"
        >
          <Badge badgeContent={0} color="error">
            <CircleNotificationsRoundedIcon />
          </Badge>
        </IconButton>
        <p>HelpDesk</p>
      </MenuItem>
      {/* <MenuItem onClick={handleProfileMenuOpen}>
        <IconButton
          size="large"
          aria-label="account of current user"
          aria-controls="primary-search-account-menu"
          aria-haspopup="true"
          color="inherit"
        >
          <AccountCircle />
        </IconButton>
        <p>Profile</p>
      </MenuItem> */}
    </Menu>
  );

  const theme = useTheme();

  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    open === false ? setOpen(true) : setOpen(false);
  };

  const handleDrawerOpenOnMouseOver = () => {
    setOpen(true);
  };

  const handleDrawerOpenOnMouseLeave = () => {
    setOpen(false);
  };

  function handleLogin(e) {
    e.preventDefault();
    localStorage.removeItem("user");
    handleMenuClose();
    setLogin(0);
    setUser(null);
    router.push(`/`);
  }

  console.log("user en navbar:", user); 

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ backgroundColor: "#EA6558" }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="open drawer"
            sx={{ mr: 2 }}
            onClick={(e) => handleDrawerOpen(e)}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            Basani SA
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            
          {/* Se agrega icono de acceso al sector desarrollos - Mesa de Ayuda */}
          { esMesaDeAyuda ? (
            <Tooltip title="Desarrollos">
            
             <IconButton
              size="large"
              aria-label="show 4 new mails"
              onClick={(e) => router.push(`/desarrollos/Desarrollos`)}
            >
                
              <Badge sx={{ color: "white" }}>
                <PostAddRoundedIcon />
              </Badge>
            </IconButton>
            </Tooltip> 
          ) : null}

          {/* Se agrega icono de acceso al sector agenda, solo usuarios del listado pueden ver la agenda */}
          {
            user !== null && usersAlmanaque.includes(user.name) ? (
              <Tooltip title="Agenda">  
            
             <IconButton
              size="large"
              aria-label="show 4 new mails"
              onClick={(e) => router.push(`/schedule/Schedule`)}
            >
                
              <Badge sx={{ color: "white" }}>
                <CalendarMonthRoundedIcon />
              </Badge>
            </IconButton>
            </Tooltip> 
            )
            : null
          }
           
            {/* <Tooltip title="Agenda">  
            
             <IconButton
              size="large"
              aria-label="show 4 new mails"
              onClick={(e) => router.push(`/schedule/Schedule`)}
            >
                
              <Badge sx={{ color: "white" }}>
                <CalendarMonthRoundedIcon />
              </Badge>
            </IconButton>
            </Tooltip>  */}

            {/* Se agrega icono de acceso al listado de internos */}
             
            { user !== null ?
            <Tooltip title="Internos">
            <IconButton
              size="large"
              aria-label="show 4 new mails"
              onClick={(e) => router.push(`/phones/Phones`)}
            >
              <Badge sx={{ color: "white" }}>
                <HeadsetMicRoundedIcon />
              </Badge>
            </IconButton>
            </Tooltip>: null}

            {/* boton para descargar el excel con todos los soportes - antes era para Fañaños,
                ahora solo para bbroscheit */}
            { user !== null && (user.name === "Bbroscheit" || user.name === "Amazzeo") ? (
                <Tooltip title="Descargar Excel">
                <IconButton
                  size="large"
                  aria-label="Descargar Excel de soportes"
                  onClick={handleDownload}
                >
                  <Badge sx={{ color: "white" }}>
                    <FileDownloadRoundedIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
            ) : null}

            {/* si el usuario es bbroscheit o Lllamanzarez muestra la vista de mesa de ayuda */}
            { user !== null && (user.name === "Bbroscheit" || user.name === "Lllamanzarez") ? (
                <Tooltip title="Mesa de Ayuda">
                <IconButton
                  size="large"
                  aria-label="show 17 new notifications"
                  color="white"
                  onClick={(e) => router.push(`/helpDesk/Principal`)}
                >
                  <Badge sx={{ color: "white" }}>
                    {/* <Badge badgeContent={5} sx={{ color:"white"}}> */}
                    <CircleNotificationsRoundedIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
            ) : null}

            { user !== null ? (
                <Tooltip title="Perfil">
                <IconButton
                  size="large"
                  aria-label="show 17 new notifications"
                  color="white"
                  onClick={(e) => router.push(`/usuarios/Perfil`)}
                >
                  <Badge sx={{ color: "white" }}>
                    {/* <Badge badgeContent={5} sx={{ color:"white"}}> */}
                    <AccountCircleSharpIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
            ) : null}

            
          </Box>
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            {/* se deshabilito el menu de celulares hasta no encontrar algo util que agregar ahi */}
            <IconButton
              size="large"
              aria-label="show more"
              aria-controls={mobileMenuId}
              aria-haspopup="true"
              onClick={handleMobileMenuOpen}
              color="inherit"
            >
              <MoreIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      {renderMobileMenu}
      {renderMenu}
      <Drawer
        variant="permanent"
        open={open}
        onMouseOver={(e) => handleDrawerOpenOnMouseOver(e)}
        onMouseLeave={(e) => handleDrawerOpenOnMouseLeave(e)}
      >
        <Divider />

        {/* Control para agregar el boton de inicio si el usuario no esta logueado */}
        {user === null ? (
          <List>
            {["Inicio"].map((text, index) => (
              <Link href={index === 0 ? "/" : "/"}>
                <ListItem key={text} disablePadding sx={{ display: "block" }}>
                  <ListItemButton
                    className={styles.listItemButton}
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                      color: "#000000",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 3 : "auto",
                        justifyContent: "center",
                      }}
                    >
                      {index === 1 ? <InboxIcon /> : <MailIcon />}
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </Link>
            ))}
          </List>
        ) : null}

        {/* solo los usuarios del sector "Mesa de Ayuda" tienen acceso al control de usuarios */}
        {esMesaDeAyuda ? (
          <List>
            {["Inicio", "Usuarios", "Nuevo Usuario", "Sectores"].map((text, index) => (
              <Link
                href={
                  index === 0
                    ? "/"
                    : index === 1
                    ? "/UsuariosV2"
                    : index === 2
                    ? "/usuarios/nuevoUsuario"
                    : "/usuarios/SectoresV2"
                }
              >
                <ListItem key={text} disablePadding sx={{ display: "block" }}>
                  <ListItemButton
                    className={styles.listItemButton}
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                      color: "#000000",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 3 : "auto",
                        justifyContent: "center",
                        color: "#EA6558",
                      }}
                    >
                      {
                        index === 0 ? (
                          <InputRoundedIcon />
                        ) : index === 1 ? (
                          <PersonRoundedIcon />
                        ) : index === 2 ? (
                          <PersonAddAltRoundedIcon />
                        ) : (
                          <CategoryRoundedIcon />
                        )
                      }
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </Link>
            ))}
          </List>
        ) : (
          <List>
            {["Inicio"].map((text, index) => (
              <Link href={index === 0 ? "/" : "/"}>
                <ListItem key={text} disablePadding sx={{ display: "block" }}>
                  <ListItemButton
                    className={styles.listItemButton}
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                      color: "#000000",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 3 : "auto",
                        justifyContent: "center",
                      }}
                    >
                      {index === 1 ? (
                        <InsertDriveFileRoundedIcon />
                      ) : (
                        <MailIcon />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </Link>
            ))}
          </List>
        )}
        <Divider />

        
        {/* Si el usuario pertenece a Mesa de Ayuda o a Sistemas se carga la barra de navegacion
            de soportes (faq e historico) - Sistemas la necesita para ver los tickets que
            tiene asignados como worker */}
        {
        esMesaDeAyuda || esSistemas ?
          <>
          <List>
            {["Soportes", "Nuevo Soporte", "Faq", " Hist. Soportes"].map((text, index) => (
              <Link
                href={
                  index === 0
                    ? "/NewTicketSupervisorV2"
                    : index === 1
                    ? "/soportes/nuevoSoporteV2"
                    : index === 2
                    ? "/Faq"
                    : index === 3
                    ? "/soportes/historicoSoportes"
                    : null
                }
              >
                <ListItem key={text} disablePadding sx={{ display: "block" }}>
                  <ListItemButton
                    className={styles.listItemButton}
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                      color: "#000000",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 3 : "auto",
                        justifyContent: "center",
                        color: "#EA6558",
                      }}
                    >
                      {index === 0 ? (
                        <InsertDriveFileRoundedIcon />
                      ) : index === 1 ? (
                        <NoteAddIcon />
                      ) : index === 2 ? (
                        <LiveHelpRoundedIcon />
                      ) : (
                        <FindInPageRoundedIcon />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </Link>
            ))}
          </List>
          
        </> :
        user != null && user.role === 1 ?
          <>
          <List>
            {["Soportes", "Nuevo Soporte", " Hist. Soportes"].map((text, index) => (
              <Link
                href={
                  index === 0
                    ? "/TicketsV2"
                    : index === 1
                    ? "/soportes/nuevoSoporteV2"
                    : index === 2
                    ? "/soportes/historicoSoportes"
                    : null
                }
              >
                <ListItem key={text} disablePadding sx={{ display: "block" }}>
                  <ListItemButton
                    className={styles.listItemButton}
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                      color: "#000000",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 3 : "auto",
                        justifyContent: "center",
                        color: "#EA6558",
                      }}
                    >
                      {index === 0 ? (
                        <InsertDriveFileRoundedIcon />
                      ) : index === 1 ? (
                        <NoteAddIcon />
                      ) : (
                        <FindInPageRoundedIcon />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </Link>
            ))}
          </List>
          
         </> : <>
          <List>
            {["Soportes", "Nuevo Soporte", " Hist. Soportes"].map((text, index) => (
              <Link
                href={
                  index === 0
                    ? "/NewTicketSupervisorGeneralV2"
                    : index === 1
                    ? "/soportes/nuevoSoporteV2"
                    : index === 2
                    ? "/soportes/historicoSoportes"
                    : null
                }
              >
                <ListItem key={text} disablePadding sx={{ display: "block" }}>
                  <ListItemButton
                    className={styles.listItemButton}
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                      color: "#000000",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 3 : "auto",
                        justifyContent: "center",
                        color: "#EA6558",
                      }}
                    >
                      {index === 0 ? (
                        <InsertDriveFileRoundedIcon />
                      ) : index === 1 ? (
                        <NoteAddIcon />
                      ) : (
                        <FindInPageRoundedIcon />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </Link>
            ))}
          </List>
          
         </>
        
        }

        <Divider />

        {/* Si el usuario puede ver y cargar capacitaciones */}
        {user !== null ? (
          user.sector === "Supervisor" || user.name === "Bbroscheit" ? (
            <List>
              {["Capacitaciones"].map((text, index) => (
                <Link href={index === 0 ? "/capacitaciones/Capacitaciones" : "/"}>
                  <ListItem key={text} disablePadding sx={{ display: "block" }}>
                    <ListItemButton
                      className={styles.listItemButton}
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                        color: "#000000",
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: open ? 3 : "auto",
                          justifyContent: "center",
                          color: "#EA6558",
                        }}
                      >
                        {index === 0 ? (
                          <ContentPasteIcon />
                        ) : (
                          <CreateNewFolderRoundedIcon />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={text}
                        sx={{ opacity: open ? 1 : 0 }}
                      />
                    </ListItemButton>
                  </ListItem>
                </Link>
              ))}
            </List>
          ) : null
        ) : null}

        <Divider />

        {/* Si el usuario puede cargar desarrollos , participar en ellos o es gerente*/}
        {user !== null ? (
          user.isprojectmanager === true || user.isprojectworker === true || usersGerentes.includes(user.name) ? (
            <List>
              {["Proyectos"].map((text, index) => (
                <Link href={index === 0 ? "/DashboardV2" : "/"}>
                  <ListItem key={text} disablePadding sx={{ display: "block" }}>
                    <ListItemButton
                      className={styles.listItemButton}
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                        color: "#000000",
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: open ? 3 : "auto",
                          justifyContent: "center",
                          color: "#EA6558",
                        }}
                      >
                        {index === 0 ? (
                          <FolderRoundedIcon />
                        ) : (
                          <CreateNewFolderRoundedIcon />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={text}
                        sx={{ opacity: open ? 1 : 0 }}
                      />
                    </ListItemButton>
                  </ListItem>
                </Link>
              ))}
            </List>
          ) : null
        ) : null}

        <Divider />

        {/* Si el usuario puede ver el dashboard*/}
        {user !== null ? (
          user.isprojectmanager === true || user.isprojectworker === true ? (
            <List>
              {["Dashboard"].map((text, index) => (
                <Link href={index === 0 ? "/TableroV2" : "/"}>
                  <ListItem key={text} disablePadding sx={{ display: "block" }}>
                    <ListItemButton
                      className={styles.listItemButton}
                      sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                        color: "#000000",
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: open ? 3 : "auto",
                          justifyContent: "center",
                          color: "#EA6558",
                        }}
                      >
                        {index === 0 ? (
                          <LeaderboardRoundedIcon />
                        ) : (
                          <CreateNewFolderRoundedIcon />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={text}
                        sx={{ opacity: open ? 1 : 0 }}
                      />
                    </ListItemButton>
                  </ListItem>
                </Link>
              ))}
            </List>
          ) : null
        ) : null}

        <Divider />

        {/* Si el usuario esta conectado permite desconectar */}
        {user !== null ? (
          <List>
            {["Desconectar"].map((text, index) => (
              <ListItem
                key={text}
                disablePadding
                sx={{ display: "block" }}
                onClick={(e) => handleLogin(e)}
              >
                <ListItemButton
                  className={styles.listItemButton}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? "initial" : "center",
                    px: 2.5,
                    color: "#000000",
                    fontFamily: "Titillium Web",
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : "auto",
                      justifyContent: "center",
                    }}
                  >
                    {index === 1 ? (
                      <ExitToAppRoundedIcon />
                    ) : (
                      <ExitToAppRoundedIcon />
                    )}
                  </ListItemIcon>
                  <ListItemText primary={text} sx={{ opacity: open ? 1 : 0 }} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        ) : null}
      </Drawer>
    </Box>
  );
}
