
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const SavedMessagesPage = () => {
    const [savedMessages, setSavedMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const location = useLocation(); // Retrieve location

    useEffect(() => {
        const fetchSavedMessages = async () => {
            const d = location.state; // Get state data
            if (!d || !d.email) {
                setError('Email not provided.');
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(`http://localhost:8090/user/saved-messages/${d.email}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch messages');
                }
                const data = await response.json();
                setSavedMessages(data.savedMessages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSavedMessages();
    }, [location.state]);

    const handleDelete = async (id) => {
        const d = location.state;
        try {
            console.log(id)
            const response = await fetch(`http://localhost:8090/user/saved-messages/${d.email}/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Failed to delete message');
            }
            setSavedMessages((prevMessages) => prevMessages.filter(msg => msg._id !== id));
        } catch (err) {
            console.error('Error deleting message:', err);
        }
    };

    const handleCopy =(content)=>{
        // const savedMsg = document.getElementById('copy');
        // let divContent = '';

        
        // for (let i = 0; i < savedMsg.length; i++) {
        //     divContent += savedMsg[i].innerText + '\n'; 
        // }

        // // Copy concatenated content to clipboard
        navigator.clipboard.writeText(content)
            .then(() => {
                alert('Content copied to clipboard!');
            })
            .catch(err => {
                console.error('Error copying text: ', err);
            });
    }

    if (loading) {
        return <div className="text-center py-4">Loading...</div>;
    }

    if (error) {
        return <div className="text-center text-red-500">{error}</div>;
    }

    return (
        <div className="container mx-auto p-6 min-h-svh bg-gray-100 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Saved Messages</h1>
            {savedMessages.length === 0 ? (
                <p className="text-gray-600 text-center">No saved messages found.</p>
            ) : (
                <ul className="space-y-4">
                    {savedMessages.map((message) => (
                        <li key={message._id} className="bg-white shadow-sm rounded-lg p-4 flex justify-between items-center hover:shadow-lg transition-shadow">
                            <p className="text-gray-800" id='copy'>{message.content}</p>
                            <div className="flex space-x-2">
                                <button 
                                    
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
                                    onClick={()=>handleCopy(message.content)}
                                >
                                    Copy
                                </button>
                                <button 
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 transition duration-200"
                                    onClick={() => handleDelete(message._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};


const handleReply = (message) => {
    console.log('Replying to:', message);
};

export default SavedMessagesPage;
