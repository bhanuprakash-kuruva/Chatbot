
import React from 'react';

import { useNavigate } from 'react-router-dom';
import './tandc.css'
function TandC() {
   

   const navigate = useNavigate();

   const handleClick = () => {
      navigate('/Signup'); 
   };

   return (
      <div className='cont'>
         <h2 style={{ textAlign: 'center',fontWeight:'400',fontSize:'30px' }}>Terms and Conditions</h2>
         <div style={{ textAlign: 'left', margin: '8px' }}>
            <h3>User Account Responsibility:</h3>
            <p>
               Users must create an account and are responsible for maintaining the confidentiality of their login information. They should notify the platform immediately of any unauthorized access.
            </p>

            <h3>Acceptable Use:</h3>
            <p>
               Users agree to use the service for lawful purposes only. Prohibited activities include harassment, spamming, and any actions that disrupt the service or compromise its security.
            </p>

            <h3>Intellectual Property Rights:</h3>
            <p>
               All content and intellectual property associated with the platform are owned by the company. Users may not reproduce or distribute any content without prior written permission.
            </p>

            <h3>Limitation of Liability:</h3>
            <p>
               The platform is not liable for any indirect or consequential damages arising from the use of its services. Liability is limited to the amount paid by the user for the service.
            </p>
         </div>
         <p>These points provide a foundation for a clear and comprehensive Terms and Conditions document.</p>
         <div className="butCont">
         <button 
            className='bu'
            onClick={handleClick} 
            aria-label="Go to Register Page"
         >
            Go to Register Page
         </button>
         </div>
      </div>
   );
}

export default TandC;