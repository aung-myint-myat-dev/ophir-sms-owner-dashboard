import Button from '@/Components/Button';
import { router } from '@inertiajs/react';
import { route } from "ziggy-js";

export default function Dashboard() {

    const logout = async() => {
       try {
            await axios.post('/logout');
            localStorage.removeItem("user");
            localStorage.removeItem("sessionId");
            router.visit('/login');
        } catch (error) {
            localStorage.removeItem("user");
            localStorage.removeItem("sessionId");
            router.visit('/login');
        }
    }

    return (
        <>
            <h1>Hello Generation</h1>
            <Button onClick={logout}>Logout</Button>
            <a href={route('inventory')}
                target="_blank" rel="noopener noreferrer">
                <span>Inventory</span>
            </a>
        </>
    )


}
