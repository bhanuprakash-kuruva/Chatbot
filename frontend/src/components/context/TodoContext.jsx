

import React, { createContext, useState, useEffect } from 'react';

export const MessageContext = createContext();
export const ReviewContext = createContext();
// export const MessageProvider = ({ children }) => {
//     const [inpListMsg, setInpListMsg] = useState([]);

//     useEffect(() => {
//         localStorage.setItem('chatMessages', JSON.stringify(inpListMsg));
//     }, [inpListMsg]);

//     useEffect(() => {
//         const savedMessages = JSON.parse(localStorage.getItem('chatMessages'));
        
//         if (savedMessages && savedMessages.length>0) {
//             setInpListMsg(savedMessages);
//         }
//     }, [inpListMsg]);

//     return (
//         <MessageContext.Provider value={{ inpListMsg, setInpListMsg }}>
//             {children}
//         </MessageContext.Provider>
//     );
// };
export const MessageProvider = ({ children }) => {
    const [inpListMsg, setInpListMsg] = useState(() => {
      const savedMessages = localStorage.getItem('chatMessages');
      return savedMessages ? JSON.parse(savedMessages) : [];
    });
  
    useEffect(() => {
      localStorage.setItem('chatMessages', JSON.stringify(inpListMsg));
    }, [inpListMsg]);
  
    return (
      <MessageContext.Provider value={{ inpListMsg, setInpListMsg }}>
        {children}
      </MessageContext.Provider>
    );
  };
  export const ReviewProvider = ({ children }) => {
    const [inpListMsg, setInpListMsg] = useState(() => {
      const savedMessages = localStorage.getItem('reviewMessages');
      return savedMessages ? JSON.parse(savedMessages) : [];
    });
  
    useEffect(() => {
      localStorage.setItem('reviewMessages', JSON.stringify(inpListMsg));
    }, [inpListMsg]);
  
    return (
      <ReviewContext.Provider value={{ inpListMsg, setInpListMsg }}>
        {children}
      </ReviewContext.Provider>
    );
  };