

import React from 'react';
import Welcome from './Welcome'; 
import './App.css'; 
const App = () => {
  
  const studentNames = ['Deepak', 'Alice', 'Robert', 'Priya'];

  return (
    <div className="student-dashboard">
      <h2>Student Dashboard Greetings</h2>
      
      {}
      <Welcome name="Deepak" />

      <hr /> 
      
      {}
      <h3>Dynamic List of Greetings:</h3>
      {studentNames.map((studentName, index) => (
        
        <Welcome 
          key={index} 
          name={studentName} 
        />
      ))}
    </div>
  );
};

export default App;