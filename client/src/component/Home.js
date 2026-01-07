import React, {useState} from 'react';
import { v4 as uuid } from "uuid";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Home() {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const generateRoomId = (e) => {
    e.preventDefault();
    const Id = uuid();
    setRoomId(Id);
    toast.success("Room Id is generated");
  };

  const joinRoom = () => {
    if (!roomId || !username) {
      toast.error("Both the field is requried");
      return;
    }
    // redirect
    navigate(`/editor/${roomId}`, {
      state: {
        username,
      },
    });
    toast.success("room is created");
  };

  const Home = () => {
    window.location.href = 'http://localhost:5173/'; // Replace with your desired URL
  };
  
  return (
    <div className="container-fluid" style={{
      background: 'linear-gradient(135deg, #3e4684 0%, #5a63ad 100%)',
      minHeight: '100vh'
    }}>
      <div className="row justify-content-center align-items-center min-vh-100">
        <div className="col-12 col-md-6">
          <div className="card border-0" style={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)'
          }}>
            <div className="card-body text-center p-5">
              <img
                src="/images/Code-Con.png"
                alt="Logo"
                className="img-fluid mx-auto d-block mb-4"
                style={{ 
                  maxWidth: '180px',
                  filter: 'drop-shadow(0 0 5px rgba(100, 140, 255, 0.3))'
                }}
              />
              <h3 className="card-title mb-4" style={{ 
                color: '#333',
                fontWeight: '600',
                letterSpacing: '1px',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
              }}>
                Join Collaborative Session
              </h3>
              
              <div className="form-group mb-4">
                <div className="input-group">
                  <span className="input-group-text" style={{
                    background: '#4b57af',
                    border: '1px solid #d1d8ff',
                    borderRight: 'none',
                    color: '#ffffff'
                  }}>
                    <i className="fas fa-key"></i>
                  </span>
                  <input
                    type="text"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    className="form-control"
                    placeholder="ROOM ID"
                    style={{
                      background: '#ffffff',
                      border: '1px solid #d1d8ff',
                      color: '#333',
                      height: '50px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
              </div>
              
              <div className="form-group mb-4">
                <div className="input-group">
                  <span className="input-group-text" style={{
                    background: '#4b57af',
                    border: '1px solid #d1d8ff',
                    borderRight: 'none',
                    color: '#ffffff'
                  }}>
                    <i className="fas fa-user"></i>
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="form-control"
                    placeholder="USERNAME"
                    style={{
                      background: '#ffffff',
                      border: '1px solid #d1d8ff',
                      color: '#333',
                      height: '50px',
                      fontSize: '1rem'
                    }}
                  />
                </div>
              </div>
              
              <button
                onClick={joinRoom}
                className="btn btn-lg w-100 mb-3"
                style={{
                  background: 'linear-gradient(to right, #4776E6, #8E54E9)',
                  border: 'none',
                  color: 'white',
                  fontWeight: '600',
                  padding: '12px',
                  borderRadius: '8px',
                  boxShadow: '0 4px 10px rgba(78, 115, 223, 0.3)',
                  transition: 'all 0.3s ease'
                }}
              >
                JOIN SESSION
              </button>
              <button
                onClick={Home}
                className="btn btn-lg w-100 mb-3"
                style={{
                  background: 'linear-gradient(to right, #11998e, #38ef7d)',
                  border: 'none',
                  color: 'white',
                  fontWeight: '600',
                  padding: '12px',
                  borderRadius: '8px',
                  boxShadow: '0 4px 10px rgba(17, 153, 142, 0.3)',
                  transition: 'all 0.3s ease'
                }}
              >
                BACK TO HOME
              </button>
              
              <p className="mt-4" style={{ color: '#5a63ad' }}>
                Don't have a room ID?{" "}
                <button
                  className="btn btn-link px-0"
                  style={{ 
                    color: '#4776E6',
                    textDecoration: 'none',
                    fontWeight: '600',
                    textShadow: '0 0 3px rgba(100, 140, 255, 0.2)'
                  }}
                  onClick={generateRoomId}
                >
                  Generate New Room
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;