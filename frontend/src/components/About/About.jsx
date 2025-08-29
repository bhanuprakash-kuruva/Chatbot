import React from 'react';
import './About.css';

const AboutPage = () => {
  return (
    <div className="about-container">
      <h1 style={{fontSize:'30px',fontWeight:'300',color:'gray'}}>About Our Chatbot</h1>
      <div className="about-content" style={{color:"black"}}>
        <p>
          Welcome to our chatbot! Our chatbot is designed to assist you with a variety of tasks, 
          providing instant responses to your questions and helping you navigate through our services.
        </p>
        <h2>Features</h2>
        <ul>
          <li>24/7 Availability: Our chatbot is here to help you anytime, day or night.</li>
          <li>Instant Responses: Get quick answers to your queries without any waiting.</li>
          <li>User-Friendly: Designed to make your experience seamless and enjoyable.</li>
          <li>Learning Capabilities: The more you interact, the smarter our chatbot gets!</li>
        </ul>
        <h2>Our Mission</h2>
        <p>
          Our mission is to enhance user experience by providing immediate assistance and 
          making information accessible to everyone. We aim to create an engaging and informative 
          platform through our advanced chatbot technology.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;

