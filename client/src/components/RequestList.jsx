import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const RequestList = () => {
    const [requests, setRequests] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/requests');
            setRequests(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/requests/${id}`, { status });
            fetchRequests();
        } catch (err) {
            console.error(err);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-800 border-green-200';
            case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 h-full">
            <div className="p-6 bg-gray-50 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 flex items-center">
                    <svg className="w-6 h-6 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                    Request History
                </h3>
            </div>

            <div className="p-6">
                {requests.length === 0 ? (
                    <div className="text-center py-10 text-gray-400">
                        <p>No requests found.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {requests.map(req => (
                            <div key={req.id} className="p-4 bg-white border border-gray-100 rounded-lg hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="font-bold text-gray-800">{req.Equipment?.name}</p>
                                        <p className="text-sm text-gray-500">Requested by: <span className="font-medium text-gray-700">{req.User?.username}</span></p>
                                        <p className="text-xs text-gray-400 mt-1">{new Date(req.requestDate).toLocaleDateString()}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(req.status)} uppercase tracking-wide`}>
                                        {req.status}
                                    </span>
                                </div>

                                {user.role === 'admin' && req.status === 'pending' && (
                                    <div className="mt-4 flex gap-2 pt-3 border-t border-gray-50">
                                        <button onClick={() => handleStatusUpdate(req.id, 'approved')} className="flex-1 bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-800 px-3 py-1.5 rounded text-sm font-medium transition border border-green-200">
                                            Approve
                                        </button>
                                        <button onClick={() => handleStatusUpdate(req.id, 'rejected')} className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-800 px-3 py-1.5 rounded text-sm font-medium transition border border-red-200">
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RequestList;
