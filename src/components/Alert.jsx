import { useContext } from 'react';
import { AlertContext } from '../contexts/AlertContext';

import { Fade, Alert } from '@mui/material';

import "./Alert.css";


export default function AlertNotification() {
    const showAlert = useContext(AlertContext);

    return (
        <div className='alert'>
            <Fade in={showAlert}>
                <Alert variant="filled" severity="success">
                    تمت العملية بنجاح
                </Alert>
            </Fade>
        </div>
    );
}