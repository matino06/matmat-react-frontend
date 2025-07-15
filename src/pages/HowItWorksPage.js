import React from "react";
import { Container, Box, Divider, CardMedia, Grid, Card, Typography, List, ListItem } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CircleIcon from '@mui/icons-material/Circle';


function HowItWorkdPage() {
    return (
        <Container sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            py: 4
        }}>
            <Card sx={{
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'backgroundWhite.main',
                gap: 3,
                p: 3,
                maxWidth: 800,
                width: '90%',
                mx: 'auto',
                boxShadow: 1,
                borderRadius: 2
            }}>
                {/* Sekcije */}
                <Box>
                    <Typography variant="h5" sx={{
                        color: 'secondary.main',
                        mb: 2,
                        fontWeight: 600
                    }}>
                        🔬 Znanstveni pristup učenju
                    </Typography>
                    <Typography variant="body1">
                        Aplikacija koristi sustav intervalnog ponavljanja za efikasno učenje matematike.
                        Algoritam prati vaš napredak i dinamički prilagođava težinu i učestalost zadataka.
                    </Typography>
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box>
                    <Typography variant="h5" sx={{
                        color: 'secondary.main',
                        mb: 2,
                        fontWeight: 600
                    }}>
                        📚 Kako učiti?
                    </Typography>
                    <List dense sx={{ pl: 2 }}>
                        {[
                            "Po prijavi dobivate zadatak za rješavanje",
                            "Koristite dropdown za pomoć ako zapnete",
                            "Ocijenite težinu nakon rješavanja",
                            "Klikom na 'Sljedeći' prelazite na novi zadatak"
                        ].map((text, index) => (
                            <ListItem key={index} sx={{ alignItems: 'flex-start', px: 0 }}>
                                <CircleIcon sx={{
                                    fontSize: '0.5rem',
                                    mt: 1.1,
                                    mr: 1.2,
                                    '@media (max-width:700px)': { fontSize: '0.4rem', mt: 1, mr: 1 },
                                    '@media (max-width:500px)': { fontSize: '0.3rem', mt: 0.8, mr: 0.8 },
                                    '@media (max-width:400px)': { fontSize: '0.25rem', mt: 0.7, mr: 0.6 }
                                }} />
                                <Typography variant="body1">{text}</Typography>
                            </ListItem>
                        ))}
                    </List>
                    <CardMedia
                        sx={{
                            py: 2,
                            width: '100%',  // Širina se prilagođava
                            height: 'auto', // Visina se prilagođava proporcionalno
                            objectFit: 'contain' // Održava proporcije slike i prikazuje je u celosti
                        }}
                        component="img"
                        image='./task_difficulty_form_example.png'
                        loading='lazy'
                    />
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box>
                    <Typography variant="h5" sx={{
                        color: 'secondary.main',
                        mb: 2,
                        fontWeight: 600
                    }}>
                        📈 Kako algoritam radi?
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                        Sustav pamti vaše rezultate i automatski određuje optimalno vrijeme za ponavljanje:
                    </Typography>

                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <CheckCircleOutlineIcon sx={{ color: 'success.main', mr: 1 }} />
                                <Typography>Prilagodba prema uspjehu</Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <CheckCircleOutlineIcon sx={{ color: 'success.main', mr: 1 }} />
                                <Typography>Prioritet težim zadacima</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    <Typography variant="body1" sx={{ mt: 2, fontWeight: 500 }}>
                        Rezultat?
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, fontWeight: 500 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <CheckCircleOutlineIcon sx={{ color: 'success.main', mr: 1 }} /> Brže i efikasnije učenje te dugotrajnije pamćenje gradiva!
                        </Box>
                    </Typography>
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box>
                    <Typography variant="h5" sx={{
                        color: 'secondary.main',
                        mb: 2,
                        fontWeight: 600
                    }}>
                        🗂️ Struktura zadataka
                    </Typography>
                    <List dense sx={{ pl: 2 }}>
                        {[
                            "Svi zadaci podijeljeni su po tipovima, a svaki tip zadataka ima više primjera",
                            "Hijerarhijski poredani s preduvjetima (npr. ne možete rješavati kvadratne nejednadžbe ako prije toga niste savladali linearne nejednadžbe)",
                            "Praćenje napretka na stranici \"Progres\"",
                        ].map((text, index) => (
                            <ListItem key={index} sx={{ alignItems: 'flex-start', px: 0 }}>
                                <CircleIcon sx={{
                                    fontSize: '0.5rem',
                                    mt: 1.1,
                                    mr: 1.2,
                                    '@media (max-width:700px)': { fontSize: '0.4rem', mt: 1, mr: 1 },
                                    '@media (max-width:500px)': { fontSize: '0.3rem', mt: 0.8, mr: 0.8 },
                                    '@media (max-width:400px)': { fontSize: '0.25rem', mt: 0.7, mr: 0.6 }
                                }} />
                                <Typography variant="body1">{text}</Typography>
                            </ListItem>
                        ))}
                    </List>

                </Box>
            </Card>
        </Container>
    );
}

export default HowItWorkdPage;