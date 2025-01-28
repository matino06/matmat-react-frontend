import React from 'react';
import { AppBar, Toolbar, Button, Box, Container, Snackbar, Alert } from '@mui/material';
import { Google } from '@mui/icons-material';
import { useUser } from '../../context/UserContext';
import { Link } from "react-router-dom";

const Navbar = () => {
    const { user, handleGoogleLogin, popUp, error, handleClose } = useUser();

    return (
        <AppBar position="static" color="primary">
            <Container>
                <Toolbar>
                    {/* Left-aligned navigation links */}
                    <Box sx={{ display: 'flex', gap: 2, flexGrow: 1 }}>
                        <Button component={Link} to="/" color="inherit">Vježbaj</Button>
                        <Button component={Link} to="/" color="inherit">Kako funkcionira</Button>
                        <Button component={Link} to="/progres" color="inherit">Progres</Button>
                        {(user && user.email == "matino0546@gmail.com") ? (
                            <Button component={Link}
                                to="/upravljanje-zadatcima"
                                color="inherit">Upravljanje Zadatcima
                            </Button>
                        ) : null}
                        {(user && user.email == "matino0546@gmail.com") ? (
                            <Button component={Link}
                                to="/pregled-zadataka"
                                color="inherit">Pregled Zadataka
                            </Button>
                        ) : null}
                    </Box>
                    {/* Right-aligned button */}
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
            {/* PopUp for error */}
            <Snackbar open={popUp} autoHideDuration={10000} onClose={handleClose}>
                <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
                    {error}
                </Alert>
            </Snackbar>
        </AppBar >
    );
};

export default Navbar;
