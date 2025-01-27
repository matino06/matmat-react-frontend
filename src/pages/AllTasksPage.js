import React from 'react';
import { Container, Typography, CircularProgress } from '@mui/material';
import { useUser } from '../context/UserContext';
import SelectTaskForm from '../components/taskForm/SelectTaskForm'

function AllTasksPage() {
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
            ) : (user === null || user.email !== "matino0546@gmail.com") ? (
                <Typography variant="h3" sx={{ textAlign: 'center' }}>
                    Nemaš pristup ovoj stranici :(
                </Typography>
            ) : (
                <SelectTaskForm />
            )}
        </Container>
    )
}

export default AllTasksPage;