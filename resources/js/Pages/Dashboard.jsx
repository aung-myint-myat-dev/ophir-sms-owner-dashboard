import Button from '@/Components/Button';
import { router } from '@inertiajs/react';

export default function Dashboard() {

    const logout = async() => {
       try {
            await axios.post('/logout');
            localStorage.removeItem("user");
            localStorage.removeItem("sessionId");
            router.visit('/login');
        } catch (error) {
            // Session သက်တမ်းကုန်လို့ Token Error တက်ရင်တောင် LocalStorage ရှင်းပြီး Login ကို ပို့ပေးမယ်
            localStorage.removeItem("user");
            localStorage.removeItem("sessionId");
            router.visit('/login');
        }
    }

    return (
        <>
            <h1>Hello Generation</h1>
            <Button onClick={logout}>Logout</Button>
        </>
    )


}
