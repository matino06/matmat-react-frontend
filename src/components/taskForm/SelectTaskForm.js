import React, { useState, useEffect } from 'react';
import { Card, Box, Typography, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import Dropdown from './Dropdown';
import apiClient from '../../context/apiClient';
import TaskReviewCard from '../card/Card';

function SelectTaskForm() {
    const [fieldsOfStudy, setFieldsOfStudy] = useState([]);
    const [fieldOfStudy, setFieldOfStudy] = useState(null);
    const [subfieldsOfStudy, setSubfieldsOfStudy] = useState([]);
    const [subfieldOfStudy, setSubfieldOfStudy] = useState(null);
    const [learningObjectives, setLearningObjectives] = useState([]);
    const [learningObjective, setLearningObjective] = useState(null);
    const [createdTasks, setCreatedTasks] = useState([]);
    const [task, setTask] = useState(null);

    useEffect(() => {
        apiClient.get('/field-of-study')
            .then((response) => {
                setFieldsOfStudy(response.data);
            })
            .catch((error) => {
                console.error('There was an error fetching the fields of study!', error);
            });
    }, []);

    useEffect(() => {
        if (!fieldOfStudy) return;

        apiClient.get(`/subfield-of-study/${fieldOfStudy.id}`)
            .then((response) => {
                setSubfieldsOfStudy(response.data);
            })
            .catch((error) => {
                console.error('There was an error fetching subfields of study!', error);
            });

    }, [fieldOfStudy]);

    useEffect(() => {
        if (!subfieldOfStudy) return;
        console.log(subfieldOfStudy)
        apiClient.get(`/learning-objective/get-objectives-with-task`, {
            params: {
                subfieldId: subfieldOfStudy.id
            }
        })
            .then((response) => {
                setLearningObjectives(response.data);
            })
            .catch((error) => {
                console.error('There was an error fetching learning objectives!', error);
            });

    }, [subfieldOfStudy]);

    useEffect(() => {
        if (!learningObjective) return;

        apiClient.get('/task/get-all-tasks', {
            params: {
                objectiveId: learningObjective.objectiveId
            }
        })
            .then((response) => {
                setCreatedTasks(response.data);

                const sortedTask = {
                    ...response.data[0],
                    explanationSteps: [...response.data[0].explanationSteps].sort((a, b) => a.stepNumber - b.stepNumber)
                };
                setTask(sortedTask);
            })
            .catch((error) => {
                console.error('There was an error fetching tasks!', error);
            });


    }, [learningObjective]);

    return (
        <Box
            sx={{
                width: 1000,
                mx: 'auto',
                mt: 4,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignContent: 'center',
                gap: 4 // Dodaje razmak između komponenti
            }}
        >
            <Card
                component="form"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    bgcolor: 'backgroundWhite.main',
                    gap: 2,
                    p: 2,
                    width: 1000,
                    mx: 'auto',
                    mt: 4
                }}
            >
                <Typography variant="h4" textAlign="center">
                    Task Form
                </Typography>

                {/* Field of Study Select */}
                <Dropdown
                    label="Field of Study"
                    options={fieldsOfStudy}
                    value={fieldOfStudy}
                    onChange={(e) => {
                        setFieldOfStudy(e.target.value);
                        setSubfieldOfStudy(null);
                        setLearningObjective(null);
                    }}
                />

                {/* Subfield of Study Select */}
                {fieldOfStudy && (
                    <Dropdown
                        label="Subfield of Study"
                        options={subfieldsOfStudy}
                        value={subfieldOfStudy}
                        onChange={(e) => {
                            setSubfieldOfStudy(e.target.value)
                            setLearningObjective(null);
                        }}
                    />
                )}

                {/* Learning Objective Select */}
                {subfieldOfStudy && (
                    <Dropdown
                        label="Learning Objective"
                        options={learningObjectives}
                        required={true}
                        value={learningObjective}
                        onChange={(e) => { setLearningObjective(e.target.value) }}
                    />
                )}

                {/* Task Select */}
                {learningObjective && (
                    <FormControl fullWidth sx={{ mt: 2 }}>
                        <InputLabel>Select Task</InputLabel>
                        <Select
                            value={task?.id || ''}
                            onChange={(e) => {
                                const selectedTask = createdTasks.find(t => t.id === e.target.value);
                                const sortedTask = {
                                    ...selectedTask,
                                    explanationSteps: [...selectedTask.explanationSteps].sort((a, b) => a.stepNumber - b.stepNumber)
                                };
                                setTask(sortedTask);
                            }}
                            label="Select Task"
                        >
                            {createdTasks.map((task) => (
                                <MenuItem key={task.id} value={task.id}>
                                    {`Task ID: ${task.id}`}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                )}
            </Card>
            {/* Task */}
            {task && (
                <TaskReviewCard task={task} />
            )}
        </Box>
    );
}

export default SelectTaskForm;