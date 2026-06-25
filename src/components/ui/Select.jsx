import React from 'react';
import { TextField, MenuItem, InputAdornment } from '@mui/material';

const darkSelectSx = {
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: 'oklch(1 0 0 / 6%)',
        color: 'oklch(0.98 0.008 210)',
        '& fieldset': { borderColor: 'oklch(1 0 0 / 12%)' },
        '&:hover fieldset': { borderColor: 'oklch(0.68 0.13 205)', borderWidth: '1.5px' },
        '&.Mui-focused fieldset': { borderColor: 'oklch(0.68 0.13 205)', borderWidth: '2px', boxShadow: '0 0 0 3px oklch(0.68 0.13 205 / 20%)' },
        '& .MuiSelect-select': { paddingLeft: '1rem', color: 'oklch(0.98 0.008 210)' },
        '& .MuiSvgIcon-root': { color: 'oklch(0.74 0.025 215)' },
    },
    '& .MuiInputLabel-root': {
        color: 'oklch(0.74 0.025 215)',
        '&.Mui-focused': { color: 'oklch(0.87 0.12 210)' },
    },
    '& .MuiFormHelperText-root': { marginLeft: '1rem', color: 'oklch(0.65 0.22 25)' },
};

const rejectedSelectSx = {
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: 'oklch(1 0 0 / 6%)',
        color: 'oklch(0.98 0.008 210)',
        '& fieldset': { borderColor: 'oklch(0.65 0.22 25)', borderWidth: '2px' },
        '&:hover fieldset': { borderColor: 'oklch(0.65 0.22 25)', borderWidth: '2px' },
        '&.Mui-focused fieldset': { borderColor: 'oklch(0.65 0.22 25)', borderWidth: '2px' },
        '& .MuiSelect-select': { paddingLeft: '1rem', color: 'oklch(0.98 0.008 210)' },
        '& .MuiSvgIcon-root': { color: 'oklch(0.74 0.025 215)' },
    },
    '& .MuiInputLabel-root': { color: 'oklch(0.65 0.22 25)', '&.Mui-focused': { color: 'oklch(0.65 0.22 25)' } },
    '& .MuiFormHelperText-root': { marginLeft: '1rem', color: 'oklch(0.65 0.22 25)' },
};

const Select = ({ label, options = [], value, onChange, placeholder = 'Select option', error, containerClassName = '', multiple = false, icon, isVerificationMode = false, isRejected = false, onToggleRejection, name, variant, ...props }) => {
    const sx = isRejected ? rejectedSelectSx : darkSelectSx;
    return (
        <div className={`w-full flex items-center gap-2 ${containerClassName}`}>
            {isVerificationMode && (
                <div
                    onClick={() => onToggleRejection?.(name)}
                    className="w-5 h-5 min-w-[20px] rounded border-2 transition-colors cursor-pointer flex items-center justify-center"
                    style={{ background: isRejected ? 'oklch(0.65 0.22 25)' : 'transparent', borderColor: isRejected ? 'oklch(0.65 0.22 25)' : 'oklch(1 0 0 / 20%)' }}
                >
                    {isRejected && <div className="w-2 h-2 bg-[oklch(0.21_0.04_240)] rounded-full" />}
                </div>
            )}
            <TextField
                select
                fullWidth
                label={label}
                name={name}
                value={value}
                onChange={onChange}
                error={!!error || isRejected}
                helperText={error ? error.message : null}
                SelectProps={{
                    multiple,
                    displayEmpty: true,
                    renderValue: (selected) => {
                        if (multiple) {
                            if (!selected || selected.length === 0) return <span style={{ color: 'oklch(0.74 0.025 215)' }}>{placeholder}</span>;
                            return (Array.isArray(selected) ? selected : [selected]).map(val => options.find(o => o.value === val)?.label || val).join(', ');
                        }
                        return options.find(o => o.value === selected)?.label || <span style={{ color: 'oklch(0.74 0.025 215)' }}>{placeholder}</span>;
                    },
                }}
                InputLabelProps={{ shrink: true }}
                InputProps={{
                    endAdornment: icon ? <InputAdornment position="end" sx={{ mr: 2, color: 'oklch(0.74 0.025 215)' }}>{icon}</InputAdornment> : null,
                }}
                sx={sx}
                {...props}
            >
                {options.map((opt) => <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>)}
            </TextField>
        </div>
    );
};

export default Select;
