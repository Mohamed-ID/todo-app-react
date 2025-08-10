import { useState } from "react";
import { TextContext } from "../contexts/AddTaskContext";
import { TaskContext } from "../contexts/SetTaskContext";
import { OwnThemeContext } from "../contexts/OwnThemeContext";
import { EditBoxState } from '../contexts/EditBoxState';
import { AlertContext } from "../contexts/AlertContext";
import { ActiveNavigationContext } from "../contexts/ActiveNavContext";

import { createTheme } from "@mui/material";


import Header from "./header";
import Nav from "./Nav";
import Task from "./Task";
import AddTask from "./AddTask";
import EditTask from "./EditTask";
import AlertNotification from "./Alert";
import DeleteAlert from "./CheckDelete";

import useGetLocalStorage from "../hooks/UseLocalStorage";

import FilterDone from "../utils/filterDoneTask";

import "./Box.css";
import FilterIncomplet from "../utils/filterIncompletTask";


export default function Box() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useGetLocalStorage();

    const [editTaskBoxState, setEditTaskBoxState] = useState({ faded: false, title: "", detail: "", id: "" });
    const [showDeleteAlert, setShowDeleteAlert] = useState({ faded: false, id: "" });
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);

    const [activeNav, setActiveNav] = useState(1);

    const theme = createTheme({
        palette: {
            navColor: {
                main: '#ffa601ff',
            },
            iptColor: {
                main: "#fff",
                med: "#ffeb3b",
                darker: "#f9a825"
            },
            btnColor: {
                main: "#fff",
                med: "#ffeb3b",
                darker: "#f9a825"
            }
        }
    });

    const filterCompletTask = FilterDone(tasks);

    const filterInCompletTask = FilterIncomplet(tasks)

    const optionTask = [tasks, filterCompletTask, filterInCompletTask];

    const theTask = optionTask[activeNav - 1].map(ele => {
        return <Task title={ele.title} detail={ele.detail} id={ele.id} wasDone={ele.wasDone} key={ele.id} />
    });



    return (
        <>
            <div className="card">
                {/* Header */}
                <Header />

                {/* Navigation */}
                <ActiveNavigationContext.Provider value={{activeNav, setActiveNav}}>
                    <OwnThemeContext.Provider value={theme}>
                        <Nav />
                    </OwnThemeContext.Provider>
                </ActiveNavigationContext.Provider>
                    

                {/* Show tasks */}
                <TaskContext.Provider value={{ tasks, setTasks }}>

                    <EditBoxState.Provider value={setEditTaskBoxState}>

                        <AlertContext.Provider value={{ setShowSuccessAlert, setShowDeleteAlert }}>
                            {theTask}
                        </AlertContext.Provider>

                    </EditBoxState.Provider>

                    <TextContext.Provider value={{ task, setTask }}>

                        <OwnThemeContext.Provider value={theme}>

                            <AddTask />

                        </OwnThemeContext.Provider>

                    </TextContext.Provider>

                </TaskContext.Provider>
            </div>

            {/* Edit task */}
            <OwnThemeContext.Provider value={theme}>

                <TaskContext.Provider value={{ tasks, setTasks }}>
                    <EditBoxState.Provider value={{ editTaskBoxState, setEditTaskBoxState }}>
                        <EditTask />
                    </EditBoxState.Provider>
                </TaskContext.Provider>


            </OwnThemeContext.Provider>

            {/* Show delete alert */}
            <AlertContext.Provider value={{ tasks, setTasks, setShowSuccessAlert, setShowDeleteAlert, showDeleteAlert }}>
                <DeleteAlert>

                </DeleteAlert>
            </AlertContext.Provider>

            {/* Show success alert */}
            <AlertContext.Provider value={showSuccessAlert}>
                <AlertNotification />
            </AlertContext.Provider>



        </>

    );
}