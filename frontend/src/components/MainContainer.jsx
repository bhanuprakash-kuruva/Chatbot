// import React, { useState, useContext } from 'react';
// // import userIcon from '../assets/user-icon.png';
// // import gptImg from '../assets/chatgptLogo.svg';
// import s from '../assets/send.svg';
// import ollama from 'ollama';
// import { Tooltip } from 'react-tooltip';
// import { Bot, CircleUserRound, Copy, Save } from 'lucide-react'
// import { MessageContext } from './context/TodoContext';
// import { useLocation } from 'react-router-dom';

// const MainContainer = () => {
//     const { inpListMsg, setInpListMsg } = useContext(MessageContext);
//     const [inpMsg, setInpMsg] = useState('');
//     const [error, setError] = useState('');
//     const location = useLocation();
//     const data = location.state;
//     const inputHandler = (e) => {
//         setInpMsg(e.target.value);
//     };

//     const submitHandler = async (e) => {
//         e.preventDefault();
//         if (!inpMsg.trim()) return;

//         const userMessage = { id: Date.now(), message: inpMsg, sender: 'user' };
//         setInpListMsg((prev) => [...prev, userMessage]);

//         try {
//             const response = await ollama.chat({
//                 model: 'llama3.2:1b',
//                 messages: [{ role: 'user', content: inpMsg }],
//             });

//             if (response?.message?.content) {
//                 const botMessage = { id: Date.now(), message: response.message.content, sender: 'bot' };
//                 setInpListMsg((prev) => [...prev, botMessage]);
//             }
//         } catch (error) {
//             console.error(error);
//             setError('Failed to get a response from the bot.');
//         } finally {
//             setInpMsg('');
//         }
//     };
//     // const copyHandler=()=>{
//     //     const divContent = document.getElementsByClassName('chat').innerText; // Get the text content of the div
//     // navigator.clipboard.writeText(divContent) // Copy to clipboard
//     //     .then(() => {
//     //         alert('Content copied to clipboard!');
//     //     })
//     //     .catch(err => {
//     //         console.error('Error copying text: ', err);
//     //     });
//     // }
//     // const saveHandler = async (m) => {
//     //     console.log(data?.email)
//     //     const response = await fetch('http://localhost:8090/user/save', {
//     //         method: 'POST',
//     //         headers: {
//     //             'Content-Type': 'application/json',
//     //         },
//     //         body: JSON.stringify({

//     //             email: data?.email,
//     //             messages: m
//     //         }),
//     //     })
//     //         .then(response => response.json())
//     //         .then(data => {
//     //             console.log('Successfully saved the content:', data);
//     //         })
//     //         .catch((error) => {
//     //             console.error('Error while saving the content:', error);
//     //         });
        
//     // }
//     const saveHandler = async (m) => {
//         console.log(m);
//         try {
//             const response = await fetch('http://localhost:8090/user/save', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     email: data?.email,
//                     messages: m
//                 }),
//             });
    
//             // Check if the response is okay
//             if (!response.ok) {
//                 const errorMessage = await response.text(); // Get the error message as text
//                 throw new Error(`HTTP error! status: ${response.status}, message: ${errorMessage}`);
//             }
    
//             const responseData = await response.json(); // Parse response data
//             console.log('Successfully saved the content:', responseData);
//         } catch (error) {
//             console.error('Error while saving the content:', error);
//         }
//     };
    
//     const copyHandler = () => {
//         const chatElements = document.getElementsByClassName('chat');
//         let divContent = '';

//         // Concatenate the text of all chat elements
//         for (let i = 0; i < chatElements.length; i++) {
//             divContent += chatElements[i].innerText + '\n'; // Add a newline for separation
//         }

//         // Copy concatenated content to clipboard
//         navigator.clipboard.writeText(divContent)
//             .then(() => {
//                 alert('Content copied to clipboard!');
//             })
//             .catch(err => {
//                 console.error('Error copying text: ', err);
//             });
//     };

//     return (
//         <div className="main flex flex-col md:flex-row min-h-screen">
//             {error && <div className="error">{error}</div>}
//             <div className="chats">
//                 {inpListMsg.map((msg) => (
//                     <div className={`chat ${msg.sender}`} key={msg.id} id={msg.id}>
//                         {msg.sender === 'user' ? (
//                             <>

//                                 {/* <img src={userIcon} alt="User" className="chatImg" /> */}
//                                 <div style={{ display: 'flex', justifyContent: 'space-between' }}><CircleUserRound size={40} /><Save className='saveUser' size={15} /><Copy className='copyUser' size={15} onClick={copyHandler} /></div>
//                                 <div><p className="txtUser" style={{ margin: '15px' }}>{msg.message}</p></div>
//                                 <Tooltip anchorSelect='.saveUser' place='bottom'>Save the message</Tooltip>
//                                 <Tooltip anchorSelect='.copyUser' place='bottom'>Copy to clipboard</Tooltip>
//                             </>
//                         ) : (
//                             <>
//                                 {/* <img src={gptImg} alt="ChatGPT" className="chatImg" /> */}

//                                 <Bot size={40} /><Save className='saveBot' size={15} onClick={()=>saveHandler(msg.message)} /><Copy className='copyBot' size={15} onClick={copyHandler} />
//                                 <p className="txtBot" style={{ margin: '10px' }}>{msg.message}</p>
//                                 <Tooltip anchorSelect='.saveBot' place='bottom'>Save the message</Tooltip>
//                                 <Tooltip anchorSelect='.copyBot' place='bottom'>Copy to clipboard</Tooltip>
//                             </>
//                         )}
//                     </div>
//                 ))}
//             </div>
//             <div className="footer">
//                 <form className="inp" onSubmit={submitHandler}>
//                     <input
//                         type="text"
//                         value={inpMsg}
//                         onChange={inputHandler}
//                         placeholder="Send a message..."
//                     />
//                     <button className="send" type="submit">
//                         <img src={s} alt="Send" />
//                     </button>
//                 </form>
//                 <p style={{ fontSize: '12px' }}>ChatBot may sometimes produce incorrect responses. Its responses are highly dependent on your questions.</p>
//             </div>
//         </div>
//     );
// };

// export default MainContainer;
// import React, { useState, useContext } from "react";
// import { Bot, CircleUserRound, Copy, Save } from "lucide-react";
// import { Tooltip } from "react-tooltip";
// import { MessageContext } from "./context/TodoContext";
// import { useLocation } from "react-router-dom";
// import ollama from "ollama";
// import s from "../assets/send.svg";

// const MainContainer = () => {
//     const { inpListMsg, setInpListMsg } = useContext(MessageContext);
//     const [inpMsg, setInpMsg] = useState("");
//     const [error, setError] = useState("");
//     const location = useLocation();
//     const userData = location.state;

//     const inputHandler = (e) => setInpMsg(e.target.value);

//     const submitHandler = async (e) => {
//         e.preventDefault();
//         if (!inpMsg.trim()) return;

//         const userMessage = { id: Date.now(), message: inpMsg, sender: "user" };
//         setInpListMsg((prev) => [...prev, userMessage]);

//         try {
//             const response = await ollama.chat({
//                 model: "llama3.2:1b",
//                 messages: [{ role: "user", content: inpMsg }],
//             });

//             if (response?.message?.content) {
//                 setInpListMsg((prev) => [
//                     ...prev,
//                     { id: Date.now(), message: response.message.content, sender: "bot" },
//                 ]);
//             }
//         } catch (err) {
//             console.error(err);
//             setError("Failed to get a response from the bot.");
//         } finally {
//             setInpMsg("");
//         }
//     };

//     const saveHandler = async (msg) => {
//         try {
//             const response = await fetch("http://localhost:8090/user/save", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ email: userData?.email, messages: msg }),
//             });

//             if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

//             console.log("Message saved successfully!");
//         } catch (err) {
//             console.error("Error saving message:", err);
//         }
//     };

//     const copyHandler = () => {
//         const chatTexts = Array.from(document.getElementsByClassName("chat"))
//             .map((el) => el.innerText)
//             .join("\n");

//         navigator.clipboard.writeText(chatTexts)
//             .then(() => alert("Chat copied to clipboard!"))
//             .catch((err) => console.error("Copy error:", err));
//     };

//     return (
//         <div className="flex flex-col md:flex-row min-h-screen">
//             {error && <div className="text-red-500 text-center">{error}</div>}

//             <div className="flex-1 overflow-y-auto p-4">
//                 {inpListMsg.map((msg) => (
//                     <div key={msg.id} className={`chat ${msg.sender} p-2 border rounded-lg mb-2`}>
//                         {msg.sender === "user" ? (
//                             <div className="flex items-center gap-2">
//                                 <CircleUserRound size={40} />
//                                 <div className="flex-1">{msg.message}</div>
//                                 <Save className="cursor-pointer" size={15} />
//                                 <Copy className="cursor-pointer" size={15} onClick={copyHandler} />
//                                 <Tooltip anchorSelect=".saveUser" place="bottom">Save</Tooltip>
//                                 <Tooltip anchorSelect=".copyUser" place="bottom">Copy</Tooltip>
//                             </div>
//                         ) : (
//                             <div className="flex items-center gap-2">
//                                 <Bot size={40} />
//                                 <div className="flex-1">{msg.message}</div>
//                                 <Save className="cursor-pointer" size={15} onClick={() => saveHandler(msg.message)} />
//                                 <Copy className="cursor-pointer" size={15} onClick={copyHandler} />
//                                 <Tooltip anchorSelect=".saveBot" place="bottom">Save</Tooltip>
//                                 <Tooltip anchorSelect=".copyBot" place="bottom">Copy</Tooltip>
//                             </div>
//                         )}
//                     </div>
//                 ))}
//             </div>

//             <div className="p-4 border-t flex flex-col">
//                 <form onSubmit={submitHandler} className="flex items-center gap-2">
//                     <input
//                         type="text"
//                         value={inpMsg}
//                         onChange={inputHandler}
//                         placeholder="Send a message..."
//                         className="flex-1 border rounded-lg p-2"
//                     />
//                     <button type="submit">
//                         <img src={s} alt="Send" className="w-6 h-6" />
//                     </button>
//                 </form>
//                 <p className="text-xs text-gray-500 mt-2">
//                     AI responses may not always be accurate. Double-check information.
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default MainContainer;
import React, { useState, useContext, useEffect } from 'react';
import { MessageContext } from './context/TodoContext';
import { Tooltip } from 'react-tooltip';
import { Bot, CircleUserRound, Copy, Save, Sun, Moon } from 'lucide-react';
import ollama from 'ollama';
import s from '../assets/send.svg';

const MainContainer = () => {
    const { inpListMsg, setInpListMsg } = useContext(MessageContext);
    const [inpMsg, setInpMsg] = useState('');
    const [error, setError] = useState('');
    const [typing, setTyping] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const savedMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];
        setInpListMsg(savedMessages);
    }, []);

    useEffect(() => {
        localStorage.setItem('chatMessages', JSON.stringify(inpListMsg));
    }, [inpListMsg]);

    const toggleDarkMode = () => setDarkMode(!darkMode);

    const inputHandler = (e) => setInpMsg(e.target.value);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!inpMsg.trim()) return;

        const userMessage = { id: Date.now(), message: inpMsg, sender: 'user' };
        setInpListMsg((prev) => [...prev, userMessage]);
        setTyping(true);
        setInpMsg('');

        try {
            const response = await ollama.chat({
                model: 'llama3.2:1b',
                messages: [{ role: 'user', content: inpMsg }],
            });
            if (response?.message?.content) {
                const botMessage = { id: Date.now(), message: response.message.content, sender: 'bot' };
                setInpListMsg((prev) => [...prev, botMessage]);
            }
        } catch (error) {
            setError('Failed to get a response from the bot.');
        } finally {
            setTyping(false);
        }
    };

    return (
        <div className={`main ${darkMode ? 'dark' : ''}`}>
            <button onClick={toggleDarkMode} className='dark-mode-toggle'>
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {error && <div className='error'>{error}</div>}
            <div className='chats'>
                {inpListMsg.map((msg) => (
                    <div className={`chat ${msg.sender}`} key={msg.id}>
                        {msg.sender === 'user' ? (
                            <div className='message-container'><CircleUserRound size={30} /> <p>{msg.message}</p></div>
                        ) : (
                            <div className='message-container'><Bot size={30} /> <p>{msg.message}</p></div>
                        )}
                    </div>
                ))}
                {typing && <div className='typing-indicator'>Chatbot is typing...</div>}
            </div>
            <div className='footer'>
                <form className='inp' onSubmit={submitHandler}>
                    <input type='text' value={inpMsg} onChange={inputHandler} placeholder='Type a message...' />
                    <button type='submit'><img src={s} alt='Send' /></button>
                </form>
            </div>
        </div>
    );
};

export default MainContainer;
