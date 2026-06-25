import React, { forwardRef } from 'react';
import { TextField, InputAdornment } from '@mui/material';

const darkInputSx = {
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: 'oklch(1 0 0 / 6%)',
        color: 'oklch(0.98 0.008 210)',
        '& fieldset': {
            borderColor: 'oklch(1 0 0 / 12%)',
        },
        '&:hover fieldset': {
            borderColor: 'oklch(0.68 0.13 205)',
            borderWidth: '1.5px',
        },
        '&.Mui-focused fieldset': {
            borderColor: 'oklch(0.68 0.13 205)',
            borderWidth: '2px',
            boxShadow: '0 0 0 3px oklch(0.68 0.13 205 / 20%)',
        },
        '& input': {
            paddingLeft: '1rem',
            color: 'oklch(0.98 0.008 210)',
            '&::placeholder': {
                color: 'oklch(0.74 0.025 215)',
                opacity: 1,
            },
        },
        '& .MuiInputAdornment-root': {
            color: 'oklch(0.74 0.025 215)',
        },
    },
    '& .MuiInputLabel-root': {
        color: 'oklch(0.74 0.025 215)',
        '&.Mui-focused': {
            color: 'oklch(0.87 0.12 210)',
        },
    },
    '& .MuiFormHelperText-root': {
        marginLeft: '1rem',
        color: 'oklch(0.65 0.22 25)',
    },
    '& .MuiInputBase-inputMultiline': {
        color: 'oklch(0.98 0.008 210)',
        paddingLeft: '0.5rem',
    },
};

const rejectedSx = {
    '& .MuiOutlinedInput-root': {
        ...darkInputSx['& .MuiOutlinedInput-root'],
        '& fieldset': { borderColor: 'oklch(0.65 0.22 25)', borderWidth: '2px' },
        '&:hover fieldset': { borderColor: 'oklch(0.65 0.22 25)', borderWidth: '2px' },
        '&.Mui-focused fieldset': { borderColor: 'oklch(0.65 0.22 25)', borderWidth: '2px' },
    },
    '& .MuiInputLabel-root': {
        color: 'oklch(0.65 0.22 25)',
        '&.Mui-focused': { color: 'oklch(0.65 0.22 25)' },
    },
    '& .MuiFormHelperText-root': { marginLeft: '1rem', color: 'oklch(0.65 0.22 25)' },
};

const Input = forwardRef(({ label, type = 'text', placeholder, value, onChange, icon, error, containerClassName = '', isVerificationMode = false, isRejected = false, onToggleRejection, name, ...props }, ref) => {
    const sx = isRejected ? rejectedSx : darkInputSx;

    return (
        <div className={`w-full flex items-center gap-2 ${containerClassName}`}>
            {isVerificationMode && (
                <div
                    onClick={() => onToggleRejection?.(name)}
                    className="w-5 h-5 min-w-[20px] rounded border-2 transition-colors cursor-pointer flex items-center justify-center"
                    style={{
                        background: isRejected ? 'oklch(0.65 0.22 25)' : 'transparent',
                        borderColor: isRejected ? 'oklch(0.65 0.22 25)' : 'oklch(1 0 0 / 20%)',
                    }}
                >
                    {isRejected && <div className="w-2 h-2 bg-[oklch(0.21_0.04_240)] rounded-full" />}
                </div>
            )}
            <TextField
                inputRef={ref}
                fullWidth
                label={label}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                error={!!error || isRejected}
                helperText={error ? error.message : null}
                InputLabelProps={{ shrink: true }}
                InputProps={{
                    endAdornment: icon ? (
                        <InputAdornment position="end" className="cursor-pointer">
                            {icon}
                        </InputAdornment>
                    ) : null,
                }}
                sx={sx}
                {...props}
            />
        </div>
    );
});

Input.displayName = 'Input';
export default Input;
