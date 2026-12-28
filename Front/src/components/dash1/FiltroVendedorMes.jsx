import { Select, MenuItem, FormControl } from "@mui/material";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";


export default function FiltroVendedorMes({
    ejecutivos = [],
    periodos = [],

    selectedVendedorId,
    onVendedorChange,

    selectedPeriodoId,
    onPeriodoChange
}) {

    const isDark = document.documentElement.classList.contains("dark");

    // =========================
    // FORMATO PERIODO
    // =========================

    const formatearPeriodo = (periodo) => {
        if (!periodo) return "";

        const valor = String(periodo);
        const anio = valor.slice(0, 4);
        const mes = Number(valor.slice(4, 6));

        const meses = [
            "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
            "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
        ];

        const nombreMes = meses[mes - 1] || valor.slice(4, 6);

        return `${nombreMes}-${anio}`;
    };

    // =========================
    // HANDLERS
    // =========================

    const handleVendedorChange = (event) => {
        onVendedorChange(event.target.value);
    };

    const handlePeriodoChange = (event) => {
        onPeriodoChange(event.target.value);
    };

    // =========================
    // THEME
    // =========================

    const theme = createTheme({
        palette: {
            mode: isDark ? "dark" : "light",
        },
        typography: {
            fontFamily: '"Manrope", sans-serif',
        },
    });

    // =========================
    // ESTILOS SELECT
    // =========================

    const selectSx = {
        borderRadius: "8px",
        color: isDark ? "#ffffff" : "#000000",

        "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            backgroundColor: isDark ? "#374151" : "white",
            color: isDark ? "#ffffff" : "#000000",
        },

        "& .MuiSelect-select": {
            color: isDark ? "#ffffff" : "#000000",
        },

        "& .MuiSvgIcon-root": {
            color: isDark ? "#9ca3af" : "#6b7280",
        },
    };

    // =========================
    // ESTILOS MENU
    // =========================

    const menuProps = {
        PaperProps: {
            sx: {
                backgroundColor: isDark ? "#1f2937" : "white",

                "& .MuiMenuItem-root": {
                    color: isDark ? "#ffffff" : "#000000",

                    "&:hover": {
                        backgroundColor: isDark
                            ? "#374151"
                            : "#f3f4f6",
                    },

                    "&.Mui-selected": {
                        backgroundColor: isDark
                            ? "#374151"
                            : "#e5e7eb",
                    },
                },
            },
        },
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <div className="w-11/12 mx-auto boxShadow rounded-lg p-2 flex flex-row items-center bg-white dark:bg-gray-800 mt-2 gap-4">

                {/* =========================
                    VENDEDOR
                ========================= */}

                <div className="flex-1 flex flex-col">

                    <label className="mb-1 poppins-regular font-medium text-sm dark:text-white">
                        Vendedor:
                    </label>

                    <FormControl fullWidth size="small">

                        <Select
                            value={selectedVendedorId ?? ""}
                            onChange={handleVendedorChange}
                            displayEmpty
                            sx={selectSx}
                            MenuProps={menuProps}
                        >

                            <MenuItem value="" disabled>
                                Seleccionar vendedor
                            </MenuItem>

                            {ejecutivos.map((ejecutivo) => (
                                <MenuItem
                                    key={ejecutivo.id}
                                    value={ejecutivo.id}
                                >
                                    {ejecutivo.name}
                                </MenuItem>
                            ))}

                        </Select>

                    </FormControl>

                </div>


                {/* =========================
                    PERÍODO
                ========================= */}

                <div className="flex-1 flex flex-col">

                    <label className="mb-1 poppins-regular font-medium text-sm dark:text-white">
                        Periodo:
                    </label>

                    <FormControl fullWidth size="small">

                        <Select
                            value={selectedPeriodoId ?? ""}
                            onChange={handlePeriodoChange}
                            displayEmpty
                            sx={selectSx}
                            MenuProps={menuProps}
                        >

                            <MenuItem value="" disabled>
                                Seleccionar periodo
                            </MenuItem>

                            {periodos.map((periodo) => (
                                <MenuItem
                                    key={periodo.id}
                                    value={periodo.periodo}
                                >
                                    {formatearPeriodo(periodo.periodo)}
                                </MenuItem>
                            ))}

                        </Select>

                    </FormControl>

                </div>

            </div>

        </ThemeProvider>
    );
}