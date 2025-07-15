import React, { useState, useEffect } from 'react';
import { Card, Button, TextField, Typography } from '@mui/material';
import Dropdown from './Dropdown';
import FileUpload from './FileUpload';
import apiClient from '../../context/apiClient';

function TaskForm() {
    const [fieldsOfStudy, setFieldsOfStudy] = useState([]);
    const [fieldOfStudy, setFieldOfStudy] = useState(null);
    const [subfieldsOfStudy, setSubfieldsOfStudy] = useState([]);
    const [subfieldOfStudy, setSubfieldOfStudy] = useState(null);
    const [learningObjectives, setLearningObjectives] = useState([]);
    const [learningObjective, setLearningObjective] = useState(null);
    const [taskText1, setTaskText1] = useState('');
    const [image, setImage] = useState(null);
    const [taskText2, setTaskText2] = useState('');
    const [solution, setSolution] = useState('');
    const [explanationSteps, setExplanationSteps] = useState([]);
    const [stepsImages, setStepsImages] = useState([])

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
        if (fieldOfStudy) {
            apiClient.get(`/subfield-of-study/${fieldOfStudy.id}`)
                .then((response) => {
                    setSubfieldsOfStudy(response.data);
                    console.log(response.data);
                })
                .catch((error) => {
                    console.error('There was an error fetching subfields of study!', error);
                });
        }

    }, [fieldOfStudy]);

    useEffect(() => {
        if (subfieldOfStudy) {
            apiClient.get(`/learning-objective/${subfieldOfStudy.id}`)
                .then((response) => {
                    setLearningObjectives(response.data);
                    console.log(response.data);
                })
                .catch((error) => {
                    console.error('There was an error fetching learning objectives!', error);
                });
        }

    }, [subfieldOfStudy]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!learningObjective) {
            console.log("Choose learning objective!");
            return;
        }

        const explanationStepsJSON = JSON.stringify(explanationSteps);

        // Form data object to send to API
        const formData = new FormData();
        formData.append('taskText1', taskText1);
        formData.append('image', image);
        formData.append('taskText2', taskText2);
        formData.append('solution', solution);
        formData.append('learningObjectiveId', learningObjective.objectiveId);
        formData.append('explanationSteps', explanationStepsJSON);
        stepsImages.forEach((file, index) => {
            if (file) {
                formData.append(`stepsImages`, file);
            }
        });

        setTaskText1('');
        setImage(null);
        setTaskText2('');
        setSolution('');
        setExplanationSteps([]);
        setStepsImages([]);

        const response = await apiClient.post('/task/create-new', formData);

        console.log(response.data);
    };

    const handleAddStep = () => {
        setExplanationSteps([
            ...explanationSteps,
            { explanation: '', stepNumber: explanationSteps.length + 1, imageName: null }
        ]);
    };

    const handleStepChange = (index, value) => {
        const updatedSteps = [...explanationSteps];
        updatedSteps[index].explanation = value;
        setExplanationSteps(updatedSteps);
    };

    const handleStepImageUpload = (index, file) => {
        const updatedSteps = [...explanationSteps];
        updatedSteps[index].imageName = file.name;
        setExplanationSteps(updatedSteps);

        const updatedStepsImages = [...stepsImages, file];
        setStepsImages(updatedStepsImages);
    };

    return (
        <Card
            component="form"
            onSubmit={handleSubmit}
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
                    onChange={(e) => setLearningObjective(e.target.value)}
                />
            )}

            {/* Task Text 1 */}
            <TextField
                label="Task Text 1"
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                value={taskText1}
                required={true}
                onChange={(e) => setTaskText1(e.target.value)}
            />

            {/* Image Upload */}
            <FileUpload
                onUpload={(e) => setImage(e.target.files[0])}
                fileName={image ? image.name : ''}
            />

            {/* Task Text 2 */}
            <TextField
                label="Task Text 2"
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                value={taskText2}
                onChange={(e) => setTaskText2(e.target.value)}
            />

            {/* Explanation Steps */}
            {explanationSteps.map((step, index) => (
                <React.Fragment key={index}>
                    <TextField
                        key={index}
                        label={`Explanation Step ${index + 1}`}
                        variant="outlined"
                        fullWidth
                        value={step.explanation}
                        onChange={(e) => handleStepChange(index, e.target.value)}
                    />
                    <FileUpload
                        onUpload={(e) => handleStepImageUpload(index, e.target.files[0])}
                        fileName={image ? image.name : ''}
                    />
                </React.Fragment>
            ))}
            <Button
                variant="contained"
                color="primary"
                onClick={handleAddStep}
                sx={{ mt: 2 }}
            >
                Add Step
            </Button>

            {/* Solution */}
            <TextField
                label="Solution"
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
            />

            {/* Submit Button */}
            <Button type="submit" variant="contained" color="primary">
                Submit
            </Button>
        </Card>
    );
}

export default TaskForm;