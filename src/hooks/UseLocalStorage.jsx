import { useState } from "react";

export default function useGetLocalStorage() {
    const [name, setName] = useState(() => {
        const saved = localStorage.getItem("task");
        const initialValue = JSON.parse(saved);
        
        if(!saved) {
            localStorage.setItem('task', JSON.stringify([]));
        }
        return initialValue || [];
    });
    return [name, setName];
}