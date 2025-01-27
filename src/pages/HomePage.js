import React, { useState, useEffect } from 'react';
import { Container, Typography, CircularProgress } from '@mui/material';
import { useUser } from '../context/UserContext';
import TaskReviewCard from '../components/card/Card';
import apiClient from '../context/apiClient';

function HomePage() {
    const { user, loading } = useUser();
    const [task, setTask] = useState(null);

    useEffect(() => {
        if (!user) return;

        const getTask = async () => {
            const taskResponse = await apiClient.get("/task/get-by-id/130");
            setTask(taskResponse.data);
            taskResponse.data.explanationSteps.sort((a, b) => a.stepNumber - b.stepNumber);
        }

        getTask();
    }, [user])

    return (
        <Container sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 2,
        }}>
            {loading || !task ? (
                <CircularProgress />
            ) : user ? (
                <TaskReviewCard task={task} />
            ) : (
                <Typography variant="h3" sx={{ textAlign: 'center' }}>
                    Prijavite se kako biste započeli s učenjem!
                </Typography>
            )}
        </Container>
    );
}

export default HomePage;
