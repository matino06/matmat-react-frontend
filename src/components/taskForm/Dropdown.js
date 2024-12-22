import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

function Dropdown({ label, options, required, value, onChange }) {
    return (
        <FormControl fullWidth>
            <InputLabel>{label}</InputLabel>
            <Select value={value || ""} label={label} onChange={onChange} required={required}>
                {options.map((option, index) => (
                    <MenuItem key={index} value={option}>
                        {option.fieldName || option.subfieldName || option.objectiveName}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}

export default Dropdown;
