import React from 'react';
import { Autocomplete, TextField, InputAdornment } from '@mui/material';

const darkAutoSx = {
    '& .MuiOutlinedInput-root': {
        borderRadius: '12px',
        backgroundColor: 'oklch(1 0 0 / 6%)',
        color: 'oklch(0.98 0.008 210)',
        '& fieldset': { borderColor: 'oklch(1 0 0 / 12%)' },
        '&:hover fieldset': { borderColor: 'oklch(0.68 0.13 205)', borderWidth: '1.5px' },
        '&.Mui-focused fieldset': { borderColor: 'oklch(0.68 0.13 205)', borderWidth: '2px', boxShadow: '0 0 0 3px oklch(0.68 0.13 205 / 20%)' },
        '& input': { paddingLeft: '0.5rem', color: 'oklch(0.98 0.008 210)' },
        '& .MuiSvgIcon-root': { color: 'oklch(0.74 0.025 215)' },
    },
    '& .MuiInputLabel-root': {
        color: 'oklch(0.74 0.025 215)',
        '&.Mui-focused': { color: 'oklch(0.87 0.12 210)' },
    },
    '& .MuiFormHelperText-root': { marginLeft: '1rem', color: 'oklch(0.65 0.22 25)' },
};

const SearchableSelect = ({ label, options = [], value, onChange, placeholder = 'Search & select...', error, containerClassName = '', icon, name, loading = false, onSearch, ...props }) => {
    const [inputValue, setInputValue] = React.useState('');

    React.useEffect(() => {
        const sel = options.find(opt => opt.value === value);
        if (sel) setInputValue(sel.label || '');
        else if (!value) setInputValue('');
    }, [value, options]);

    return (
        <div className={`w-full ${containerClassName}`}>
            <Autocomplete
                id={name}
                options={options}
                getOptionLabel={(option) => typeof option === 'string' ? option : option?.label || ''}
                value={options.find(opt => opt.value === value) || null}
                loading={loading}
                inputValue={inputValue}
                onInputChange={(event, newInputValue, reason) => {
                    if (reason === 'input' || reason === 'clear') {
                        setInputValue(newInputValue);
                        if (onSearch) onSearch(newInputValue);
                    }
                }}
                filterOptions={onSearch ? (x) => x : undefined}
                onChange={(event, newValue) => {
                    if (onChange) onChange({ target: { name, value: newValue ? newValue.value : '' } });
                    setInputValue(newValue ? (newValue.label || '') : '');
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        label={label}
                        placeholder={placeholder}
                        error={!!error}
                        helperText={error ? error.message : null}
                        InputLabelProps={{ shrink: true }}
                        InputProps={{
                            ...params.InputProps,
                            endAdornment: (
                                <>
                                    {params.InputProps.endAdornment}
                                    {icon && <InputAdornment position="end" sx={{ mr: 1 }}>{icon}</InputAdornment>}
                                </>
                            ),
                        }}
                        sx={{ ...darkAutoSx, ...(props.sx || {}) }}
                    />
                )}
                {...props}
            />
        </div>
    );
};

export default SearchableSelect;
