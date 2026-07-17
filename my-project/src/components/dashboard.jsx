import { useEffect, useState } from "react"
import { tokenExpire, clearAuth} from "@/utilites/authUtil"
import { useNavigate } from "react-router-dom"

export default function Dashboard(){
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        const saveDetails = localStorage.getItem('details');
        return saveDetails ? JSON.parse(saveDetails) : { name: 'Guest', email: '' }
    })

    useEffect(() => {
        if(tokenExpire()) {
            clearAuth();
            navigate('/login');
            return
        }
    }, []);

    return(
        <div className="text-center">
            <h1>Hi {user.name}</h1>
            <h1>{user.email}</h1>
        </div>
    )
}