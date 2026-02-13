import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import EquipmentList from '../components/EquipmentList';
import RequestList from '../components/RequestList';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8 flex justify-between items-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="mt-2 opacity-90">Manage equipment and requests efficiently.</p>
                </div>
                <div className="text-right">
                    <p className="text-lg font-semibold">Welcome, {user.username}</p>
                    <span className="inline-block bg-white text-indigo-600 text-xs px-2 py-1 rounded-full uppercase font-bold tracking-wide mt-1">{user.role}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <EquipmentList />
                <RequestList />
            </div>
        </div>
    );
};

export default Dashboard;
