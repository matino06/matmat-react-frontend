import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, CircularProgress } from '@mui/material';
import { useUser } from '../context/UserContext';
import ProgressList from '../components/progressList/ProgressList'
import apiClient from '../context/apiClient';

function ProgressPage() {
    const { user, loading } = useUser();
    const [objectives, setObjectives] = useState(null);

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
            {loading || (objectives == null && user) ? (
                <CircularProgress />
            ) : user ? (
                <ProgressList objectives={objectives} />
            ) : (
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="80vh">
                    <Box component="img" src="/undraw_hello_ccwj.svg" alt="No tasks illustration" sx={{
                        width: 500,
                        [`@media (max-width:700px)`]: { width: 400 },
                        [`@media (max-width:450px)`]: { width: 300 },
                    }} />
                    <Typography variant="h3" sx={{ color: "primary.main", textAlign: "center", marginTop: 2 }}>
                        Prijavite se kako biste vidjeli progres!
                    </Typography>
                </Box>
            )}
        </Container>
    );
}

export default ProgressPage;
