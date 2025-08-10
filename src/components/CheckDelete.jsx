import { Fade, Container, Box, Button } from "@mui/material"
import { useContext } from "react";

import { AlertContext } from "../contexts/AlertContext";

import RemoveTask from '../utils/removeTask';

import "./CheckDelete.css"

export default function DeleteAlert() {
    const { tasks, setTasks, setShowSuccessAlert, setShowDeleteAlert, showDeleteAlert } = useContext(AlertContext);
    

    function handleDeleteAlert() {
        setTasks(RemoveTask(tasks, showDeleteAlert.id));
        setShowDeleteAlert({ faded: false, id: "" });
        setShowSuccessAlert(true);
        setTimeout(() => {
            setShowSuccessAlert(false);
        }, 2000)
    }

    function handleCloseDeleteAlert() {
        setShowDeleteAlert({ faded: false, id: "" });
    }


    return (
        <Fade in={showDeleteAlert.faded}>
            <Container maxWidth="md" className="warning">
                <Box className="warning-content">
                    <h2>هل أنت متأكد في حذف المهمة</h2>
                    <span>بعد حذف هذه المهمة لا يمكنك إسترجاعها</span>
                    <Box >
                        <Button
                            variant="outlined"
                            color="main"
                            onClick={handleDeleteAlert}
                        >
                            نعم
                        </Button>

                        <Button
                            variant="outlined"
                            color="main"
                            onClick={handleCloseDeleteAlert}
                        >
                            إلغاء
                        </Button>
                    </Box>
                </Box>

            </Container>
        </Fade>

    );
}
