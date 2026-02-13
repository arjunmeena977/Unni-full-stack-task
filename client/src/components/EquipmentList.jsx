import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const EquipmentList = () => {
    const [equipment, setEquipment] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchEquipment();
    }, []);

    const fetchEquipment = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/equipment');
            setEquipment(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRequest = async (id) => {
        try {
            await axios.post('http://localhost:5000/api/requests', { equipmentId: id });
            alert('Request sent!');
        } catch (err) {
            alert('Failed to send request');
        }
    };

    const [newEquipment, setNewEquipment] = useState({ name: '', description: '', quantity: 1 });

    const handleAddEquipment = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/equipment', newEquipment);
            setNewEquipment({ name: '', description: '', quantity: 1 });
            fetchEquipment();
            alert('Equipment added!');
        } catch (err) {
            alert('Failed to add equipment');
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="p-6 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800 flex items-center">
                    <svg className="w-6 h-6 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    Equipment Inventory
                </h3>
                <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-indigo-200 dark:text-indigo-900">{equipment.length} Items</span>
            </div>

            <div className="p-6">
                {user.role === 'admin' && (
                    <form onSubmit={handleAddEquipment} className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-100 shadow-sm transition-all hover:shadow-md">
                        <h4 className="font-bold mb-4 text-blue-800 flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                            Add New Equipment
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input
                                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                placeholder="Equipment Name"
                                value={newEquipment.name}
                                onChange={e => setNewEquipment({ ...newEquipment, name: e.target.value })}
                                required
                            />
                            <input
                                className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                placeholder="Description"
                                value={newEquipment.description}
                                onChange={e => setNewEquipment({ ...newEquipment, description: e.target.value })}
                            />
                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    className="border border-gray-300 p-2 rounded w-24 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                    placeholder="Qty"
                                    value={newEquipment.quantity}
                                    onChange={e => setNewEquipment({ ...newEquipment, quantity: parseInt(e.target.value) })}
                                    min="1"
                                    required
                                />
                                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex-grow font-medium transition shadow-sm hover:shadow">Add</button>
                            </div>
                        </div>
                    </form>
                )}

                <div className="space-y-4">
                    {equipment.map(item => (
                        <div key={item.id} className="flex justify-between items-center p-4 bg-white border border-gray-100 rounded-lg hover:shadow-md transition-shadow group">
                            <div>
                                <div className="flex items-center">
                                    <span className="font-bold text-gray-800 text-lg">{item.name}</span>
                                    <span className={`ml-3 text-xs px-2 py-1 rounded-full ${item.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {item.status === 'available' ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                                <p className="text-xs text-gray-400 mt-1">Quantity: {item.quantity}</p>
                            </div>
                            {user.role === 'user' && item.status === 'available' && (
                                <button onClick={() => handleRequest(item.id)} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:shadow transition transform hover:-translate-y-0.5">
                                    Request
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EquipmentList;
