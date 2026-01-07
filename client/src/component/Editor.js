import React, { useEffect, useRef } from "react";
import "codemirror/mode/javascript/javascript";
import "codemirror/theme/dracula.css";
import "codemirror/addon/edit/closetag";
import "codemirror/addon/edit/closebrackets";
import "codemirror/lib/codemirror.css";
import CodeMirror from "codemirror";
import { ACTIONS } from "../Actions";
import 'codemirror/addon/scroll/simplescrollbars'; // Required for 'simple' scrollbars
import 'codemirror/addon/scroll/simplescrollbars.css';

function Editor({ socketRef, roomId, onCodeChange }) {
  const editorRef = useRef(null);
  
  useEffect(() => {
    const init = async () => {
      const editor = CodeMirror.fromTextArea(
        document.getElementById("realtimeEditor"),
        {
          mode: { name: "javascript", json: true },
          theme: "dracula",
          autoCloseTags: true,
          autoCloseBrackets: true,
          lineNumbers: true,
          lineWrapping: true,
          tabSize: 2,
          styleActiveLine: true,
          matchBrackets: true,
          scrollbarStyle: "simple",
        }
      );
      
      // for sync the code
      editorRef.current = editor;
      
      // Custom styling for the editor
      const editorContainer = editor.getWrapperElement();
      editorContainer.style.borderRadius = '8px';
      editorContainer.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.15)';
      editorContainer.style.border = '1px solid #d1d8ff';
      
      editor.setSize(null, "100%");
      
      editorRef.current.on("change", (instance, changes) => {
        const { origin } = changes;
        const code = instance.getValue(); // code has value which we write
        onCodeChange(code);
        if (origin !== "setValue") {
          socketRef.current.emit(ACTIONS.CODE_CHANGE, {
            roomId,
            code,
          });
        }
      });
    };
    init();
  }, []);

  // data receive from server
  useEffect(() => {
    if (socketRef.current) {
      socketRef.current.on(ACTIONS.CODE_CHANGE, ({ code }) => {
        if (code !== null) {
          editorRef.current.setValue(code);
        }
      });
    }
    return () => {
      socketRef.current.off(ACTIONS.CODE_CHANGE);
    };
  }, [socketRef.current]);

  return (
    <div style={{ height: "600px" }} className="editor-container">
      <div className="editor-header p-2 d-flex justify-content-between align-items-center" style={{
        background: '#4b57af',
        borderTopLeftRadius: '8px',
        borderTopRightRadius: '8px',
        borderBottom: '1px solid #d1d8ff'
      }}>
        <h5 className="m-0" style={{ color: '#ffffff' }}>Code Editor</h5>
        <div className="editor-controls">
          <span className="editor-status px-2 py-1 rounded" style={{ 
            background: 'rgba(39, 174, 96, 0.2)',
            color: '#ffffff',
            fontSize: '0.8rem',
            border: '1px solid #2ecc71'
          }}>
            Connected
          </span>
        </div>
      </div>
      <textarea id="realtimeEditor"></textarea>
    </div>
  );
}

export default Editor;