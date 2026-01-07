import React from 'react';
import Avatar from 'react-avatar';

function Client({username}) {
  return (
    <div className="client-container d-flex align-items-center mb-3 p-2 rounded" style={{
      background: 'linear-gradient(to right, #3e4684, #5a63ad)',
      border: '1px solid #d1d8ff',
      transition: 'all 0.3s ease'
    }}>
      <Avatar
        name={username.toString()}
        size={45}
        round="10px"
        className="mr-3"
        textSizeRatio={2}
        style={{
          boxShadow: '0 0 10px rgba(100, 140, 255, 0.3)'
        }}
      />
      <span className='mx-2 fw-bold' style={{
        color: '#ffffff',
        fontSize: '0.95rem',
        letterSpacing: '0.5px'
      }}>
        {username.toString()}
      </span>
    </div>
  );
}

export default Client;