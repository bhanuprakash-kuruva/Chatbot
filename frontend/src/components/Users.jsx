

import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const location = useLocation();
    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const d = location.state; 
            console.log(d.email)
            const response = await fetch(`http://localhost:8090/admin/users/${d.email}`); // Replace with your backend API URL
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            console.log(data);
            setUsers(data.users);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="container mx-auto min-h-screen bg-white w-screen overflow-y-auto p-6">
            <h1 className="text-3xl text-orange-300 font-bold mb-4">User List</h1>
            {/* <button 
                onClick={fetchUsers} 
                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-400 mb-4"
            >
                Fetch Users
            </button> */}
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}
            <table className="min-w-full bg-white border border-gray-500">
                <thead>
                    <tr className="bg-gray-200 text-orange-400 uppercase text-3xl leading-normal">
                        <th className="py-3 px-6 text-left">First Name</th>
                        <th className="py-3 px-6 text-left">Last Name</th>
                        <th className="py-3 px-6 text-left">Email</th>
                    </tr>
                </thead>
                <tbody className="text-gray-600 text-xl font-light">
                    {users.length > 0 ? (
                        users.map(user => (
                            <tr key={user._id} className="border-b hover:bg-gray-100">
                                <td className="py-3 px-6">{user.firstName}</td>
                                <td className="py-3 px-6">{user.lastName}</td>
                                <td className="py-3 px-6">{user.email}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" className="text-center py-3">No users found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Users;
