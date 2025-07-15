import React from 'react';
import { Card, Box, Typography } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock'; // Ikona za zaključano
import LockOpenIcon from '@mui/icons-material/LockOpen'; // Ikona za otključano



function ProgressList({ objectives }) {

    objectives = objectives.reduce((acc, current) => {
        // Provjeri posljednju grupu u nizu
        const lastGroup = acc[acc.length - 1];

        // Ako ne postoji ili se subfieldName razlikuje, dodaj novu grupu
        if (!lastGroup || lastGroup.subfieldName !== current.subfieldName) {
            acc.push({
                subfieldName: current.subfieldName,
                objectives: [{
                    objectiveName: current.objectiveName,
                    unlocked: current.unlocked
                }]
            });
        }
        // Inače dodaj objektiv u postojeću grupu
        else {
            lastGroup.objectives.push({
                objectiveName: current.objectiveName,
                unlocked: current.unlocked
            });
        }

        return acc;
    }, []);

    console.log(objectives)

    return (
        <Card
            sx={{
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'backgroundWhite.main',
                gap: 3,  // Povećali smo gap za bolju separaciju između subfieldova
                p: 2,
                width: 1000,
                mx: 'auto',
                mt: 4
            }}
        >
            {objectives.map(sub => (
                <Box key={sub.subfieldName}>
                    {/* Subfield naslov */}
                    <Typography
                        key={sub.subfieldId}
                        variant="h6"
                        sx={{
                            color: 'primary.main',
                            mb: 1,  // Margin bottom za razmak između naslova i prvog objektiva
                            borderBottom: 1,  // Dodajemo liniju ispod naslova
                            borderColor: 'primary.main',
                            pb: 0.5  // Padding ispod teksta za vizualni razmak od linije
                        }}
                    >
                        {sub.subfieldName}
                    </Typography>

                    {/* Lista objektiva za ovaj subfield */}
                    {sub.objectives.map((obj, index) => (
                        <Box
                            key={index}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                ml: 2  // Margin left za uvučenu listu
                            }}
                        >
                            {obj.unlocked ? (
                                <LockOpenIcon key={index} sx={{ color: 'primary.main' }} />
                            ) : (
                                <LockIcon key={index} sx={{ color: 'secondary.main' }} />
                            )}
                            <Typography
                                variant="body1"
                                sx={{
                                    color: obj.unlocked ? 'primary.main' : 'secondary.main',
                                    fontWeight: obj.unlocked ? 'bold' : 'normal'
                                }}
                            >
                                {obj.objectiveName}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            ))}
        </Card>
    );
}

export default ProgressList;