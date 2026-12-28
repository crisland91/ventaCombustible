import React, { useState, useEffect } from "react";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import dayjs from 'dayjs';


export default function FiltroFechas({ sellers = [], selectedVendedorId, onVendedorChange }) {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const isDark = document.documentElement.classList.contains('dark');

    const [ejecutivos, setEjecutivos] = useState([]);

    


    const handleStartDateChange = (newValue) => {
        setStartDate(newValue);
        console.log('Fecha inicio:', dayjs(newValue).format('DD/MM/YYYY'));
    };

    const handleEndDateChange = (newValue) => {
        setEndDate(newValue);
        console.log('Fecha fin:', dayjs(newValue).format('DD/MM/YYYY'));
    };

    const handleVendedorChange = (event) => {
        onVendedorChange(event.target.value);
    };

    const theme = createTheme({
        palette: {
            mode: isDark ? 'dark' : 'light',
        },
        typography: {
            fontFamily: '"Manrope", sans-serif',
        },
    });

    const datePickerSx = isDark ? {
        '& .MuiInputBase-root': {
            backgroundColor: '#374151',
            borderRadius: '8px',
            color: '#ffffff',
        },
        '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#4b5563',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#6b7280',
        },
        '& .MuiInputLabel-root': {
            color: '#9ca3af',
        },
        '& .MuiSvgIcon-root': {
            color: '#9ca3af',
        },
    } : {
        '& .MuiInputBase-root': {
            backgroundColor: 'white',
            borderRadius: '8px',
        },
        '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#d1d5db',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#9ca3af',
        },
        '& .MuiSvgIcon-root': {
            color: '#6b7280',
        },
    };

    console.log("FiltroFechas renderizado");

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <div className="w-11/12 mx-auto boxShadow rounded-lg p-2 flex flex-row items-center bg-white dark:bg-gray-800 mt-2 gap-4">
                    <div className="flex-1 flex flex-col">
                        <label className="mb-1 poppins-regular font-medium text-sm dark:text-white">Vendedor:</label>
                        <FormControl fullWidth size="small">
                            <InputLabel id="vendedor-label" className="dark:text-white"></InputLabel>
                            <Select
                                labelId="vendedor-label"
                                value={selectedVendedorId ?? ''}
                                label="Seleccionar"
                                onChange={handleVendedorChange}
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
                                <MenuItem value="vendedor1" disabled>Seleccionar vendedor</MenuItem>
                                {sellers.map((seller) => (
                                    <MenuItem key={seller.Id} value={seller.Id}>
                                        {seller.Ejecutivo}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>

                    <div className="flex-1 flex flex-col">
                        <label className="mb-1 poppins-regular font-medium text-sm dark:text-white">Inicio:</label>
                        <DatePicker
                            value={startDate}
                            onChange={handleStartDateChange}
                            format="DD/MM/YYYY"
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    size: "small",
                                    sx: datePickerSx
                                }
                            }}
                        />
                    </div>

                    <div className="flex-1 flex flex-col">
                        <label className="mb-1 poppins-regular font-medium text-sm dark:text-white">Fin:</label>
                        <DatePicker
                            value={endDate}
                            onChange={handleEndDateChange}
                            format="DD/MM/YYYY"
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    size: "small",
                                    sx: datePickerSx
                                }
                            }}
                        />
                    </div>
                </div>

                <div>
                    {ejecutivos.map((ejecutivo) => (
                        <p key={ejecutivo.id}>
                            {ejecutivo.name}
                        </p>
                    ))}
                </div>
            </LocalizationProvider>
        </ThemeProvider>




    );
}
    