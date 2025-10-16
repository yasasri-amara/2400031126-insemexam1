
import React from 'react';

/**
 * A functional component that displays a personalized welcome message.
 * @param {object} props - The component's properties.
 * @param {string} props.name - The name of the student to greet.
 * @returns {JSX.Element} The welcome message element.
 */
const Welcome = (props) => {
  
  const { name } = props; 

  

  return (
    <div className="welcome-message">
      {}
      <h1>Welcome, {name}!</h1>
      <p>This is your personalized student dashboard.</p>
    </div>
  );
};

export default Welcome;