import { useContext } from 'react';
import { TaskContext } from '../contexts/SetTaskContext';
import { EditBoxState } from '../contexts/EditBoxState';


import IconButton from '@mui/material/IconButton';
import CreateOutlinedIcon from '@mui/icons-material/CreateOutlined';
import CheckIcon from '@mui/icons-material/Check';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { blue } from '@mui/material/colors';


import MarkDone from '../utils/markDone';
import FilterDone from '../utils/filterDoneTask';



import "./Task.css";
import { AlertContext } from '../contexts/AlertContext';


export default function Task({ title = "null", detail = "null", id = "", wasDone = true }) {
    const { tasks, setTasks } = useContext(TaskContext);
    const setEditTaskBoxState = useContext(EditBoxState);
    const {setShowSuccessAlert, setShowDeleteAlert} = useContext(AlertContext);

    const theme = createTheme({
        palette: {
            primary: {
                light: blue[300],
                main: blue[500],
                dark: blue[700],
            }
        },
    });
    

    function handleRemoveTask() {
        setShowDeleteAlert({faded: true, id: id});
    }

    function handleDoneTask() {
        setTasks(MarkDone(tasks, id));

        setShowSuccessAlert(true);

        setTimeout(() => {
            setShowSuccessAlert(false);
        }, 2000);
    }

    function handleEditTask() {
        setEditTaskBoxState({faded: true, title: title, detail: detail, id: id});
    }


    return (
        <div className="task" id={id}>
            <div className="task-info">
                <div className="title">
                    <span className={wasDone ? "active" : ""}>{title}</span>
                </div>
                <div className="detail">
                    <span>{detail}</span>
                </div>
            </div>


            <div className="menu">
                <ThemeProvider theme={theme}>
                    <IconButton 
                    size="medium" 
                    sx={{ color: 'primary.light' }}
                    onClick={handleEditTask}
                    >
                        <CreateOutlinedIcon fontSize='small' />
                    </IconButton>

                    <IconButton size="medium"
                        sx={wasDone ? { bgcolor: 'success.main', ":hover": { bgcolor: "success.main" } } : { color: 'success.main' }}
                        onClick={handleDoneTask}
                    >
                        <CheckIcon fontSize='small' />
                    </IconButton>

                    <IconButton size="medium" color='error' onClick={handleRemoveTask}>
                        <DeleteOutlineOutlinedIcon fontSize='small' />
                    </IconButton>
                </ThemeProvider>
            </div>
            
        </div>
    );
}