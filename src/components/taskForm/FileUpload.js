import React from 'react';
import { Box, Input, Typography } from '@mui/material';

function FileUpload({ onUpload, fileName }) {
    return (
        <Box>
            <Typography variant="body1" gutterBottom>
                Upload Image
            </Typography>
            <Input type="file" onChange={onUpload} />
            {fileName && <Typography variant="body2">Selected: {fileName}</Typography>}
        </Box>
    );
}

export default FileUpload;
