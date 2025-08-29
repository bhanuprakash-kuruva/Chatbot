
import React, { useContext } from 'react';
import logo from '../assets/chatgpt.svg';
import home from '../assets/home.svg';
import msg from '../assets/message.svg';
import rocket from '../assets/rocket.svg';
import { CircleX ,MessageSquareOff,Bot,Settings} from 'lucide-react';
import { MessageContext } from './context/TodoContext';
import { useNavigate,useLocation } from 'react-router-dom';
import {Tooltip} from 'react-tooltip';
const Sidebar = () => {
  const { inpListMsg, setInpListMsg } = useContext(MessageContext);
  const navigate = useNavigate();
  const location = useLocation();
    const data = location.state;
  const handleClick = (id) => {
    
    const updatedMessages = inpListMsg.filter(msg => msg.id !== id && !(msg.sender === 'bot' && msg.userId === id));
    
    setInpListMsg(updatedMessages);
    localStorage.setItem('chatMessages', JSON.stringify(updatedMessages));
  };

  const gotoHome = () => {
    navigate('/');
  };
  const gotoSaved=()=>{
    const dataToSend = {email:data?.email}
    navigate('/saved',{state:dataToSend})
  }
  const clearMsgs=()=>{
    setInpListMsg([])
    localStorage.removeItem('chatMessages')
  }
  const showUsers =()=>{
    console.log('bhanu')
    const d = {email:data?.email}
    navigate('/users',{state:d})
  }
  const gotoSettings =()=>{

  }
  return (
    <div className="sidebar">
      <div className="upper">
        <div className="top">
          {/* <img src={logo} alt="ChatGPT Logo" className="logo" /> */}
          <Bot size='25px'/>
          <span className="brand">ChatBot</span>
          <div>
          <a className='tool' ><MessageSquareOff className='squ'  onClick={clearMsgs}/></a>
          <Tooltip anchorSelect='.tool' place='top'>Clear the chat</Tooltip>
          </div>
        </div>
        <div className="recent">
          <p>Recent chat</p>
        {inpListMsg.length > 0 ? (
          
          inpListMsg.map((m) =>
            m.sender === 'user' ? (
              <div className="bottom" key={m.id}>
                <button className="query">
                  {m.message}
                  <a className='x'><CircleX className='circle' onClick={() => handleClick(m.id)} aria-label="Delete message" /></a>
                  <Tooltip anchorSelect='.x' place='top'>Clear the message from recents</Tooltip>
                </button>
              </div>
            ) : null
          )
        ) : (
          <div className="no-messages" >No messages available</div>
        )}
        </div>
      </div>
      <div className="lower">
        <div className="list" onClick={gotoHome} role="button" tabIndex={0} onKeyPress={(e) => e.key === 'Enter' && gotoHome()}>
          <img src={home} alt="Home" className="listImg" />Home
        </div>
        <div className="list" onClick={gotoSaved}>
          <img src={msg} alt="Saved Messages" className="listImg" />Saved Messages
        </div>
        {/* {
          data.show ? 
          <div className="list" onClick={showUsers}>
          <img src={rocket} alt="Upgrade to Pro" className="listImg" />show Users
        </div>
          :<div className="list">
          <img src={rocket} alt="Upgrade to Pro" className="listImg" />Upgrade to Pro
        </div>
        } */}
        <div className="list" onClick={gotoSettings}>
        <Settings className='listImg' size={30} />Settings
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
