import { useContext, useEffect } from "react";
import { TextContext } from "../contexts/AddTaskContext"
import { TaskContext } from "../contexts/SetTaskContext";


import { Grid, Input, Button } from "@mui/material";
import { ThemeProvider } from "@mui/material";

import RandomId from "../utils/randomId";

import "./AddTask.css";
import { OwnThemeContext } from "../contexts/OwnThemeContext";


export default function AddTask() {
    const { tasks, setTasks } = useContext(TaskContext);
    const { task, setTask } = useContext(TextContext);
    const theTheme = useContext(OwnThemeContext);

    useEffect(() => {
        localStorage.setItem("task", JSON.stringify(tasks));
    }, [tasks])


    function textChange(event) {
        setTask(event.target.value);
    }

    function addTaskEvent() {
        const id = RandomId();
        setTasks([...tasks, { id: id, title: task, detail: "", wasDone: false }]);
        setTask("");
    }

    return (
        <>
            <ThemeProvider theme={theTheme}>
                <Grid container spacing={6} className="layout">
                    <Grid size={8} >
                        <Input value={task} onChange={textChange} type="text" disableUnderline={true} fullWidth placeholder="أدخل المهمة" sx={{ bgcolor: "iptColor.darker", color: "iptColor.main" }} className="add-task-ipt" />
                    </Grid>
                    <Grid size={4}>
                        <Button className="add-btn"
                            variant="contained"
                            color="btnColor"
                            sx={{ color: "btnColor.main", bgcolor: "btnColor.darker" }}
                            onClick={addTaskEvent}
                        >
                            أضف المهمة
                        </Button>
                    </Grid>
                </Grid>
            </ThemeProvider>
        </>
    );
}