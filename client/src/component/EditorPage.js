import React, { useEffect, useRef, useState } from "react";
import Client from "./Client";
import Editor from "./Editor";
import { initSocket } from "../Socket";
import { ACTIONS } from "../Actions";
import {
  useNavigate,
  useLocation,
  Navigate,
  useParams,
} from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";

// List of supported languages
const LANGUAGES = [
  "python3",
  "java",
  "cpp",
  "nodejs",
  "c",
  "ruby",
  "go",
  "scala",
  "bash",
  "sql",
  "pascal",
  "csharp",
  "php",
  "swift",
  "rust",
  "r",
];

const chatGpt = () => {
  window.location.href = 'https://chatgpt.com'; // Replace with your desired URL
};
const Home = () => {
  window.location.href = 'http://localhost:5173/'; // Replace with your desired URL
};

function EditorPage() {
  const [clients, setClients] = useState([]);
  const [output, setOutput] = useState("");
  const [isCompileWindowOpen, setIsCompileWindowOpen] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("python3");
  const codeRef = useRef(null);

  const Location = useLocation();
  const navigate = useNavigate();
  const { roomId } = useParams();

  const socketRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      socketRef.current = await initSocket();
      socketRef.current.on("connect_error", (err) => handleErrors(err));
      socketRef.current.on("connect_failed", (err) => handleErrors(err));

      const handleErrors = (err) => {
        console.log("Error", err);
        toast.error("Socket connection failed, Try again later");
        navigate("/");
      };

      socketRef.current.emit(ACTIONS.JOIN, {
        roomId,
        username: Location.state?.username,
      });

      socketRef.current.on(
        ACTIONS.JOINED,
        ({ clients, username, socketId }) => {
          if (username !== Location.state?.username) {
            toast.success(`${username} joined the room.`);
          }
          setClients(clients);
          socketRef.current.emit(ACTIONS.SYNC_CODE, {
            code: codeRef.current,
            socketId,
          });
        }
      );

      socketRef.current.on(ACTIONS.DISCONNECTED, ({ socketId, username }) => {
        toast.success(`${username} left the room`);
        setClients((prev) => {
          return prev.filter((client) => client.socketId !== socketId);
        });
      });
    };
    init();

    return () => {
      socketRef.current && socketRef.current.disconnect();
      socketRef.current.off(ACTIONS.JOINED);
      socketRef.current.off(ACTIONS.DISCONNECTED);
    };
  }, []);

  if (!Location.state) {
    return <Navigate to="/" />;
  }

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      toast.success("Room ID is copied");
    } catch (error) {
      console.log(error);
      toast.error("Unable to copy the room ID");
    }
  };

  const leaveRoom = async () => {
    navigate("/");
  };

  const runCode = async () => {
    setIsCompiling(true);
    try {
      const response = await axios.post("http://localhost:5000/compile", {
        code: codeRef.current,
        language: selectedLanguage,
      });
      console.log("Backend response:", response.data);
      setOutput(response.data.output || JSON.stringify(response.data));
    } catch (error) {
      console.error("Error compiling code:", error);
      setOutput(error.response?.data?.error || "An error occurred");
    } finally {
      setIsCompiling(false);
    }
  };

  const toggleCompileWindow = () => {
    setIsCompileWindowOpen(!isCompileWindowOpen);
  };

  return (
    <div className="container-fluid vh-100 d-flex flex-column" style={{
      background: '#f8f9fa',
      overflow: 'hidden'
    }}>
      <div className="row flex-grow-1" style={{ margin: 0 }}>
        {/* Client panel */}
        <div className="col-md-2 d-flex flex-column p-0" style={{
          background: '#3e4684',
          borderRight: '1px solid #d1d8ff',
          boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)'
        }}>
          <div className="py-3 px-3 text-center" style={{
            borderBottom: '1px solid #5a63ad'
          }}>
            <img
              src="/images/code-con.png"
              alt="Logo"
              className="img-fluid mx-auto"
              style={{ 
                maxWidth: '120px',
                filter: 'drop-shadow(0 0 5px rgba(100, 140, 255, 0.3))'
              }}
            />
            <h5 className="mt-2 mb-0" style={{ 
              color: '#ffffff',
              fontWeight: '600',
              letterSpacing: '1px',
            }}>Code-Collab</h5>
          </div>

          {/* Client list container */}
          <div className="d-flex flex-column flex-grow-1 overflow-auto p-3">
            <div className="d-flex align-items-center mb-3">
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#4cd137',
                marginRight: '10px'
              }}></div>
              <span style={{
                color: '#ffffff',
                fontWeight: '600',
                fontSize: '0.9rem',
                letterSpacing: '1px',
                textTransform: 'uppercase'
              }}>Active Members</span>
            </div>
            
            <div className="clients-container">
              {clients.map((client) => (
                <Client key={client.socketId} username={client.username} />
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="p-3" style={{
            borderTop: '1px solid #5a63ad'
          }}>
            <button className="btn w-100 mb-2" onClick={Home} style={{
              background: 'linear-gradient(to right, #4776E6, #8E54E9)',
              border: 'none',
              color: 'white',
              fontWeight: '600',
              padding: '10px',
              borderRadius: '8px',
              boxShadow: '0 4px 10px rgba(78, 115, 223, 0.3)',
              transition: 'all 0.3s ease'
            }}>
              <i className="fas fa-home me-2"></i> Home
            </button>

            <button className="btn w-100 mb-2" onClick={chatGpt} style={{
              background: 'linear-gradient(to right, #11998e, #38ef7d)',
              border: 'none',
              color: 'white',
              fontWeight: '600',
              padding: '10px',
              borderRadius: '8px',
              boxShadow: '0 4px 10px rgba(17, 153, 142, 0.3)',
              transition: 'all 0.3s ease'
            }}>
              <i className="fas fa-robot me-2"></i> AI Chat Bot
            </button>

            <button className="btn w-100 mb-2" onClick={copyRoomId} style={{
              background: 'linear-gradient(to right, #2193b0, #6dd5ed)',
              border: 'none',
              color: 'white',
              fontWeight: '600',
              padding: '10px',
              borderRadius: '8px',
              boxShadow: '0 4px 10px rgba(33, 147, 176, 0.3)',
              transition: 'all 0.3s ease'
            }}>
              <i className="fas fa-copy me-2"></i> Copy Room ID
            </button>
            
            <button className="btn w-100" onClick={leaveRoom} style={{
              background: 'linear-gradient(to right, #cb2d3e, #ef473a)',
              border: 'none',
              color: 'white',
              fontWeight: '600',
              padding: '10px',
              borderRadius: '8px',
              boxShadow: '0 4px 10px rgba(203, 45, 62, 0.3)',
              transition: 'all 0.3s ease'
            }}>
              <i className="fas fa-sign-out-alt me-2"></i> Leave Room
            </button>
          </div>
        </div>

        {/* Editor panel */}
        <div className="col-md-10 d-flex flex-column p-0">
          {/* Language selector */}
          <div className="p-3 d-flex justify-content-between align-items-center" style={{
            background: '#4b57af',
            borderBottom: '1px solid #d1d8ff'
          }}>
            <div className="d-flex align-items-center">
              <h5 className="mb-0 me-3" style={{ color: '#ffffff' }}>Room: {roomId.substring(0, 8)}...</h5>
              <span className="badge px-2 py-1" style={{ 
                background: 'rgba(39, 174, 96, 0.2)',
                color: '#ffffff',
                border: '1px solid #2ecc71'
              }}>
                Active
              </span>
            </div>
            
            <div className="d-flex align-items-center">
              <label htmlFor="language-select" className="me-2" style={{ color: '#ffffff' }}>Language:</label>
              <select
                id="language-select"
                className="form-select"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                style={{
                  background: '#ffffff',
                  border: '1px solid #d1d8ff',
                  color: '#333',
                  borderRadius: '6px',
                  padding: '6px 12px'
                }}
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Editor
            socketRef={socketRef}
            roomId={roomId}
            onCodeChange={(code) => {
              codeRef.current = code;
            }}
          />
        </div>
      </div>

      {/* Compiler toggle button */}
      <button
        className="btn position-fixed bottom-0 end-0 m-3"
        onClick={toggleCompileWindow}
        style={{ 
          zIndex: 1050,
          background: 'linear-gradient(to right, #4776E6, #8E54E9)',
          border: 'none',
          color: 'white',
          fontWeight: '600',
          padding: '12px 20px',
          borderRadius: '8px',
          boxShadow: '0 4px 10px rgba(78, 115, 223, 0.4)',
          transition: 'all 0.3s ease'
        }}
      >
        <i className={`fas ${isCompileWindowOpen ? 'fa-times' : 'fa-code'} me-2`}></i>
        {isCompileWindowOpen ? "Close Compiler" : "Open Compiler"}
      </button>

      {/* Compiler section */}
      <div
        className={`p-3 ${isCompileWindowOpen ? 'd-block' : 'd-none'}`}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: isCompileWindowOpen ? '30vh' : '0',
          transition: 'height 0.3s ease-in-out',
          overflowY: 'auto',
          zIndex: 1040,
          background: '#3e4684',
          borderTop: '1px solid #d1d8ff',
          boxShadow: '0 -5px 10px rgba(0, 0, 0, 0.2)'
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="m-0" style={{ color: '#ffffff' }}>
            <i className="fas fa-terminal me-2"></i>
            Compiler Output <span style={{ opacity: 0.8 }}>({selectedLanguage})</span>
          </h5>
          <div>
            <button
              className="btn me-2"
              onClick={runCode}
              disabled={isCompiling}
              style={{
                background: 'linear-gradient(to right, #11998e, #38ef7d)',
                border: 'none',
                color: 'white',
                fontWeight: '600',
                padding: '8px 15px',
                borderRadius: '6px',
                boxShadow: '0 4px 10px rgba(17, 153, 142, 0.3)',
                transition: 'all 0.3s ease'
              }}
            >
              <i className={`fas ${isCompiling ? 'fa-spinner fa-spin' : 'fa-play'} me-2`}></i>
              {isCompiling ? "Compiling..." : "Run Code"}
            </button>
            <button 
              className="btn" 
              onClick={toggleCompileWindow}
              style={{
                background: '#ffffff',
                border: '1px solid #d1d8ff',
                color: '#333',
                fontWeight: '600',
                padding: '8px 15px',
                borderRadius: '6px',
                transition: 'all 0.3s ease'
              }}
            >
              <i className="fas fa-times me-2"></i>
              Close
            </button>
          </div>
        </div>
        <pre className="p-3 rounded" style={{
          background: '#ffffff',
          border: '1px solid #d1d8ff',
          color: '#333',
          maxHeight: '20vh',
          overflow: 'auto',
          fontFamily: 'monospace',
          fontSize: '0.9rem',
          boxShadow: 'inset 0 0 5px rgba(0, 0, 0, 0.1)'
        }}>
          {output || "Output will appear here after compilation"}
        </pre>
      </div>
    </div>
  );
}

export default EditorPage;