import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { ErrorOutline } from '@mui/icons-material';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '93.5vh',
                        backgroundColor: 'accent.main',
                        p: 4,
                        textAlign: 'center',
                    }}
                >
                    <Container maxWidth="sm">
                        <ErrorOutline sx={{ fontSize: 80, color: 'secondary.main', mb: 2 }} />
                        <Typography variant="h3" sx={{ fontWeight: 'bold', color: 'textWhite.main', mb: 2 }}>
                            Ups! Došlo je do greške.
                        </Typography>
                        <Typography variant="h6" sx={{ color: 'textWhite.main', mb: 3 }}>
                            Izgleda da nešto nije u redu. Molimo pokušajte ponovo ili kontaktirajte podršku.
                        </Typography>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            sx={{
                                padding: '10px 20px',
                                fontSize: '1rem',
                                borderRadius: '20px',
                                backgroundColor: 'primary.main',
                                '&:hover': { backgroundColor: 'primary.main' },
                            }}
                            onClick={() => window.location.reload()}
                        >
                            Pokušajte ponovo
                        </Button>
                    </Container>
                </Box>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
