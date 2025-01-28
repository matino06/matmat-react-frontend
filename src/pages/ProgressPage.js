import React, { useState, useEffect } from 'react';
import { Container, Typography, CircularProgress } from '@mui/material';
import { useUser } from '../context/UserContext';
import ProgressList from '../components/progressList/ProgressList'
import apiClient from '../context/apiClient';

function ProgressPage() {
    const { user, loading } = useUser();
    const [objectives, setObjectives] = useState([]);

    useEffect(() => {
        if (!user) return;

        apiClient.get('/learning-objective/get-objectives-with-status', {
            params: {
                email: user.email
            }
        })
            .then((response) => {
                setObjectives(response.data);
            })
            .catch((error) => {
                console.error('There was an error fetching the fields of study!', error);
            });
    }, [user]);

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
                <ProgressList objectives={objectives} />
            ) : (
                <Typography variant="h3" sx={{ textAlign: 'center' }}>
                    Prijavite se kako biste započeli s učenjem!
                </Typography>
            )}
        </Container>
    );
}

export default ProgressPage;
