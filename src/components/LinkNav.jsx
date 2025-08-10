import { useContext } from "react";

import Button from "@mui/material/Button";
import { ThemeProvider } from "@mui/material";

import { OwnThemeContext } from "../contexts/OwnThemeContext";
import { ActiveNavigationContext } from "../contexts/ActiveNavContext";

export default function LinkNav({ where = "Link", id }) {
    const theTheme = useContext(OwnThemeContext);
    const {activeNav, setActiveNav} = useContext(ActiveNavigationContext);
    

    return (
        <>
            <ThemeProvider theme={theTheme}>
                <Button
                variant={id === activeNav ? "contained" : "outlined"} 
                color="navColor" 
                sx={{fontWeight: "600"}}
                onClick={() => {
                    setActiveNav(id);
                }}
                >
                    {where}
                </Button>
            </ThemeProvider>
        </>
    );
}