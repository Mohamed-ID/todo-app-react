import { useContext } from 'react';
import { OwnThemeContext } from '../contexts/OwnThemeContext';
import { TaskContext } from '../contexts/SetTaskContext';
import { EditBoxState } from '../contexts/EditBoxState';


import TextField from '@mui/material/TextField';
import Fade from '@mui/material/Fade';
import { Container, Box, Button, ThemeProvider } from '@mui/material';


import "./EditTask.css"

export default function EditTask() {
    const theTheme = useContext(OwnThemeContext);
    const { editTaskBoxState, setEditTaskBoxState } = useContext(EditBoxState);
    const { tasks, setTasks } = useContext(TaskContext);


    function handleChangeTitleTask(event) {
        setEditTaskBoxState({ ...editTaskBoxState, title: event.target.value });
    }

    function handleChangeDetailTask(event) {
        setEditTaskBoxState({ ...editTaskBoxState, detail: event.target.value });
    }

    function handleCloseBox() {
        setEditTaskBoxState({ faded: false, title: "", detail: "" });
    }

    function handleEditBox() {
        setTasks(
            tasks.map(ele =>
                ele.id === editTaskBoxState.id
                    ? { ...ele, title: editTaskBoxState.title, detail: editTaskBoxState.detail }
                    : ele
            )
        );
        handleCloseBox();
    }

    return (
        <Fade in={editTaskBoxState.faded}>
            <Container maxWidth="md" className='edit-task'>
                <ThemeProvider theme={theTheme}>
                    <Box
                        sx={{
                            width: "360px",
                            padding: "30px",
                            bgcolor: "#333",
                            color: "#fff",
                            display: "flex",
                            gap: 2,
                            flexDirection: "column",
                            zIndex: "2",
                            borderRadius: "10px"
                        }}
                    >
                        <h3>تعديل المهمة</h3>
                        <TextField
                            id="standard-helperText"
                            label="Title"
                            defaultValue={editTaskBoxState.title}
                            variant="standard"
                            color='navColor'
                            sx={{
                                marginBottom: 1.5,
                                "& .MuiInputBase-root": {
                                    transition: "color 0.2s ease",
                                    color: "gray"
                                },
                                "& .MuiInputBase-root.Mui-focused": {
                                    color: "#fff"
                                },
                                "& .MuiInput-underline:before": {
                                    borderBottomColor: "gray"
                                },
                                "& .MuiInput-underline:hover:before": {
                                    borderBottomColor: "gray"
                                },
                                "& .MuiFormLabel-root": {
                                    color: "gray"
                                },
                                "& .MuiFormLabel-root.Mui-focused": {
                                    color: "navColor"
                                },
                                "& .MuiInputBase-input": {
                                    direction: "rtl"
                                },
                            }}
                            onChange={handleChangeTitleTask}
                        />
                        <TextField
                            id="standard-helperText"
                            label="Detail"
                            defaultValue={editTaskBoxState.detail}
                            variant="standard"
                            color='navColor'
                            sx={{
                                marginBottom: 1.5,
                                "& .MuiInputBase-root": {
                                    transition: "color 0.2s ease",
                                    color: "gray",
                                    direction: "rtl"
                                },
                                "& .MuiInputBase-root.Mui-focused": {
                                    color: "#fff"
                                },
                                "& .MuiInput-underline:before": {
                                    borderBottomColor: "gray"
                                },
                                "& .MuiInput-underline:hover:before": {
                                    borderBottomColor: "gray"
                                },
                                "& .MuiFormLabel-root": {
                                    color: "gray"
                                },
                                "& .MuiFormLabel-root.Mui-focused": {
                                    color: "navColor"
                                },
                                "& .MuiInputBase-input": {
                                    direction: "rtl"
                                },
                            }}
                            onChange={handleChangeDetailTask}
                        />
                        
                        <Box
                            sx={{
                                display: "flex",
                                gap: 2
                            }}
                        >
                            <Button
                                variant="contained"
                                color='navColor'
                                onClick={handleEditBox}
                            >
                                تم
                            </Button>

                            <Button
                                variant="contained"
                                color='navColor'
                                onClick={handleCloseBox}
                            >
                                إلغاء
                            </Button>
                        </Box>
                    </Box>
                </ThemeProvider>
            </Container>
        </Fade>
    );
}