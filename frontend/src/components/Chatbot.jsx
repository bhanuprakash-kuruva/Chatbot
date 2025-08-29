import React from 'react'

import { MessageProvider } from './context/TodoContext';
import MainContainer from './MainContainer'

import Sidebar from './Sidebar'
const Chatbot = () => {
  return (
    <div>
      <MessageProvider>
        <div className="App">
          <Sidebar/> 

           <MainContainer />
        </div>
      </MessageProvider>
    </div>
  )
}

export default Chatbot
