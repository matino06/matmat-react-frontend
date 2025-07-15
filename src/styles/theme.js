import { createTheme } from '@mui/material';

const theme = createTheme({
    palette: {
        primary: {
            main: "#399918",
        },
        secondary: {
            main: "#FFAAAA",
        },
        accent: {
            main: "#FF7777",
        },
        textBlack: {
            main: "#1E1E1E",
        },
        textWhite: {
            main: "#ECFFE6",
        },
        backgroundWhite: {
            main: "#ECFFE6",
            contrastText: '#399918',
        },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        fontSize: 14,
        h1: {
            fontSize: '3rem',
            '@media (max-width:700px)': { fontSize: '2.6rem' },
            '@media (max-width:500px)': { fontSize: '2.4rem' },
            '@media (max-width:400px)': { fontSize: '2.3rem' },
        },
        h2: {
            fontSize: '2.5rem',
            fontWeight: '500',
            '@media (max-width:700px)': { fontSize: '2.1rem' },
            '@media (max-width:500px)': { fontSize: '1.8rem' },
            '@media (max-width:400px)': { fontSize: '1.6rem' },
        },
        h3: {
            fontSize: '2.1rem',
            '@media (max-width:700px)': { fontSize: '1.8rem' },
            '@media (max-width:500px)': { fontSize: '1.6rem' },
            '@media (max-width:400px)': { fontSize: '1.4rem' },
        },
        h4: {
            fontSize: '1.7rem',
            '@media (max-width:700px)': { fontSize: '1.4rem' },
            '@media (max-width:500px)': { fontSize: '1.2rem' },
            '@media (max-width:400px)': { fontSize: '1rem' },
        },
        body1: {
            fontSize: '1.3rem',
            '@media (max-width:700px)': { fontSize: '1rem' },
            '@media (max-width:500px)': { fontSize: '0.8rem' },
            '@media (max-width:400px)': { fontSize: '0.6rem' },
        },
        explanationStepBody: {
            fontSize: '1rem',
            '@media (max-width:1100px)': { fontSize: '0.9rem' },
            '@media (max-width:700px)': { fontSize: '0.7rem' },
            '@media (max-width:500px)': { fontSize: '0.57rem' },
            '@media (max-width:420px)': { fontSize: '0.46rem' },
        },
    },
});

export default theme;