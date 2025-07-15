import React, { useState } from 'react';
import { Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, Button, Tooltip } from '@mui/material';

const TaskDifficultySelector = ({ onDifficultySelect, onHandleTaskSubmit }) => {
    const [selectedValue, setSelectedValue] = useState(''); // stanje za odabrani radio button

    const difficultyLevels = [
        { label: 'Potpuni zaborav', value: 0, color: '#ff9800' },
        { label: 'Netočno riješeno, rješenje shvaćeno', value: 1, color: '#ffc107' },
        { label: 'Netočno riješeno, iako se rješenje čini lagan', value: 2, color: '#ffeb3b' },
        { label: 'Točno riješeno, ali s velikim naporom', value: 3, color: '#cddc39' },
        { label: 'Točno riješeno nakon malo razmišljanja', value: 4, color: '#8bc34a' },
        { label: 'Savršen odgovor', value: 5, color: '#399918' },
    ];

    const handleRadioChange = (event) => {
        const value = event.target.value;
        setSelectedValue(value); // postavi odabrani radio button
        onDifficultySelect(value); // pozovi callback s novim odabirom
    };

    return (
        <FormControl component="fieldset"
            sx={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
            <FormLabel component="legend" sx={{
                color: 'primary.main'
            }} >Odaberite težinu zadatka</FormLabel>
            <RadioGroup
                onChange={handleRadioChange}
                row
                value={selectedValue}
            >
                {difficultyLevels.map((level) => (
                    <FormControlLabel
                        key={level.value}
                        value={level.value}
                        control={
                            <Tooltip title={level.label} arrow>
                                <Radio
                                    sx={{
                                        px: 1.2,
                                        [`@media (max-width:400px)`]: { px: 0.8 },
                                        [`@media (max-width:370px)`]: { px: 0.7 },
                                        [`@media (max-width:355px)`]: { px: 0.5 },
                                        color: level.color,
                                        '&.Mui-checked': {
                                            color: level.color,
                                        }
                                    }}
                                />
                            </Tooltip>
                        }
                    />
                ))}
                <Button
                    onClick={onHandleTaskSubmit}
                    sx={{
                        backgroundColor: 'primary.main',
                        color: 'textWhite.main',
                        fontSize: '1rem',
                        [`@media (max-width:700px)`]: { fontSize: '0.75rem' },
                        [`@media (max-width:600px)`]: { fontSize: '0.6rem' },
                        '&.Mui-disabled': {
                            backgroundColor: 'primary.main',
                            opacity: 0.8,
                            pointerEvents: 'none',
                        }
                    }}
                    disabled={!selectedValue}
                >
                    Sljedeći
                </Button>
            </RadioGroup>
        </FormControl>
    );
};

export default TaskDifficultySelector;
