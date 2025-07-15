import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, CircularProgress } from '@mui/material';
import { useUser } from '../context/UserContext';
import TaskReviewCard from '../components/card/Card';
import apiClient from '../context/apiClient';

function HomePage() {
    const { user, loading } = useUser();
    const [task, setTask] = useState(null);
    const [reloadLoading, setReloadLoading] = useState(false);
    const [taskKey, setTaskKey] = useState(0);
    const [noMoreTasks, setNoMoreTasks] = useState(false);

    useEffect(() => {
        if (!user || loading) {
            setTask(null);
            return;
        };

        const getTask = async () => {
            try {
                const taskResponse = await apiClient.get("/task/get-new");
                if (taskResponse.data == "No more tasks for today!") {
                    setNoMoreTasks(true);
                    setTask(null);
                    return;
                }

                taskResponse.data.explanationSteps.sort((a, b) => a.stepNumber - b.stepNumber);
                setTask(taskResponse.data);
            } catch (error) {
                console.error("Error fetching task:", error);
            }
        }

        getTask();
    }, [user, loading]);

    const reloadTask = async () => {
        if (!user || loading) {
            setTask(null);
            return;
        };

        setReloadLoading(true);

        try {
            const taskResponse = await apiClient.get("/task/get-new");

            if (taskResponse.data == "No more tasks for today!") {
                setNoMoreTasks(true);
                setTask(null);
                return;
            }

            taskResponse.data.explanationSteps.sort((a, b) => a.stepNumber - b.stepNumber);
            setTask(taskResponse.data);
            setTaskKey(prevKey => prevKey + 1);
        } catch (error) {
            console.error("Error reloading task:", error);
        } finally {
            setReloadLoading(false);
        }
    };

    return (
        <Container sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 4,
            '@media (max-width:600px)': { py: 1 },
            px: 1,
        }}>
            {!noMoreTasks && (loading || reloadLoading || !task && user) ? (
                <CircularProgress />
            ) : task ? (
                <TaskReviewCard
                    key={taskKey}
                    task={task}
                    onTaskSubmit={reloadTask}
                />
            ) : (
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="80vh">
                    <Box component="img" src="/undraw_hello_ccwj.svg" alt="No tasks illustration" sx={{
                        width: 500,
                        [`@media (max-width:700px)`]: { width: 400 },
                        [`@media (max-width:450px)`]: { width: 300 },
                    }} />
                    <Typography variant="h3" sx={{ color: "primary.main", textAlign: "center", marginTop: 2 }}>
                        {noMoreTasks
                            ? "Nema više zadataka za danas. Vratite se sutra!"
                            : "Prijavite se kako biste započeli s učenjem!"}
                    </Typography>
                </Box>
            )}
        </Container>
    );
}

export default HomePage;