import React from "react";
import { Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material';

export default function FiltroVendedor({ sellers = [], selectedVendedorId, onVendedorChange }) {
    const isDark = document.documentElement.classList.contains('dark');

    const theme = createTheme({
        palette: {
            mode: isDark ? 'dark' : 'light',
        },
        typography: {
            fontFamily: '"Manrope", sans-serif',
        },
    });

    const handleChange = (event) => {
        onVendedorChange(event.target.value);
    };

    return (
        <ThemeProvider theme={theme}>
            <FormControl fullWidth size="small">
                <InputLabel id="vendedor-label" className="dark:text-white"></InputLabel>
                <Select
                    labelId="vendedor-label"
                    value={selectedVendedorId ?? ''}
                    label="Seleccionar"
                    onChange={handleChange}
                    className="bg-white dark:bg-gray-700"
                    sx={{
                        borderRadius: '8px',
                        color: isDark ? '#ffffff' : '#000000',
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            backgroundColor: isDark ? '#374151' : 'white',
                            color: isDark ? '#ffffff' : '#000000',
                        },
                        '& .MuiSelect-select': {
                            color: isDark ? '#ffffff' : '#000000',
                        },
                        '& .MuiInputLabel-root': {
                            color: isDark ? '#9ca3af' : '#6b7280',
                        },
                        '& .MuiSvgIcon-root': {
                            color: isDark ? '#9ca3af' : '#6b7280',
                        },
                        '& .MuiPaper-root': {
                            backgroundColor: isDark ? '#1f2937' : 'white',
                        },
                    }}
                    MenuProps={{
                        PaperProps: {
                            sx: {
                                backgroundColor: isDark ? '#1f2937' : 'white',
                                '& .MuiMenuItem-root': {
                                    color: isDark ? '#ffffff' : '#000000',
                                    '&:hover': {
                                        backgroundColor: isDark ? '#374151' : '#f3f4f6',
                                    },
                                    '&.Mui-selected': {
                                        backgroundColor: isDark ? '#374151' : '#e5e7eb',
                                    },
                                },
                            },
                        },
                    }}
                >
                    <MenuItem value="" disabled>Seleccionar vendedor</MenuItem>
                    {sellers.map((seller) => (
                        <MenuItem key={seller.Id} value={seller.Id}>
                            {seller.Ejecutivo}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </ThemeProvider>
    );
}
