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
        },
        h2: {
            fontSize: '2.5rem',
        },
        h3: {
            fontSize: '2.1rem',
        },
        h4: {
            fontSize: '1.7rem',
        },
        body1: {
            fontSize: '1.3rem',
        },
    },
});

export default theme;