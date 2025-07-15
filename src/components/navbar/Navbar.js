import React from 'react';
import {
    AppBar,
    Toolbar,
    Button,
    Box,
    Container,
    Snackbar,
    Alert,
    IconButton,
    Drawer,
    List,
    ListItem,
    useMediaQuery,
    Divider
} from '@mui/material';
import { Google, Menu, Close } from '@mui/icons-material';
import { useUser } from '../../context/UserContext';
import { Link } from "react-router-dom";

const Navbar = () => {
    const { user, handleGoogleLogin, popUp, error, handleClose } = useUser();
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const isMobile = useMediaQuery('(max-width:670px)');

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const navigationLinks = (
        <>
            <Button component={Link} to="/" color="inherit">Vježbaj</Button>
            <Button component={Link} to="/kako-funkcionira" color="inherit">Kako funkcionira</Button>
            <Button component={Link} to="/progres" color="inherit">Progres</Button>
            {(user && user.email === "matino0546@gmail.com") && (
                <>
                    <Button component={Link} to="/upravljanje-zadatcima" color="inherit">Upravljanje Zadatcima</Button>
                    <Button component={Link} to="/pregled-zadataka" color="inherit">Pregled Zadataka</Button>
                </>
            )}
        </>
    );

    const drawer = (
        <Box sx={{ textAlign: 'center', p: 2 }}>
            <IconButton onClick={handleDrawerToggle} sx={{ mb: 2 }}>
                <Close />
            </IconButton>
            <Divider />
            <List>
                {React.Children.toArray(navigationLinks.props.children).map((item, index) => (
                    <ListItem key={index} sx={{ justifyContent: 'center' }}>
                        {item}
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <AppBar position="static" color="primary">
            <Container>
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    {isMobile && (
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                        >
                            <Menu />
                        </IconButton>
                    )}

                    {!isMobile && (
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            {navigationLinks}
                        </Box>
                    )}

                    <Button
                        onClick={handleGoogleLogin}
                        variant="contained"
                        color="backgroundWhite"
                        startIcon={!user && <Google />}
                    >
                        {user ? "Odjava" : "Google Prijava"}
                    </Button>
                </Toolbar>
            </Container>

            <nav>
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: 240
                        },
                    }}
                >
                    {drawer}
                </Drawer>
            </nav>

            <Snackbar open={popUp} autoHideDuration={7000} onClose={handleClose}>
                <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
                    {error}
                </Alert>
            </Snackbar>
        </AppBar>
    );
};

export default Navbar;