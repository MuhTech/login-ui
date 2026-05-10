import { Navigate } from "react-router-dom";

function Dashboard() {
    const token = localStorage.getItem("token");
    
    if (!token) {
        return <Navigate to="/" />;
    }

    const logout = () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <div>
            <h1>Welcome to Dashboard</h1>

            <button onClick={logout}>
                Logout
            </button>
        </div>   
    );
}

export default Dashboard;