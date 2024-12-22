import React from 'react';
import { Container, Typography, CircularProgress } from '@mui/material';
import { useUser } from '../context/UserContext';
import TaskReviewCard from '../components/card/Card';

function HomePage() {
    const { user, loading } = useUser();

    return (
        <Container sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 2,
        }}>
            {loading ? (
                <CircularProgress />
            ) : user ? (
                <TaskReviewCard />
            ) : (
                <Typography variant="h3" sx={{ textAlign: 'center' }}>
                    Prijavite se kako biste započeli s učenjem!
                </Typography>
            )}
        </Container>
    );
}

export default HomePage;
