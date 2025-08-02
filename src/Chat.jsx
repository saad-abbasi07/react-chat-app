import React, { useEffect, useRef, useState } from 'react'
import './Chat.css';

export default function Chat() {

    const [username , setUsername] = useState('');
    const [message , setMessage] = useState('');
    const [chat , setChat] = useState([]);
    const chatEndRef = useRef(null);

    const handelSubmit = (e) => {
        e.preventDefault();
    
        if(message.trim()==='') return;

        const newMsg = {name : username || 'Anonymous' , text : message};
        setChat ((prev) => [...prev , newMsg]);
        setMessage();
    };
    useEffect(()=>{
        chatEndRef.current?.scrollIntoView({behavior : 'smooth'});
    },[]);
  return (
    <div>
      <div className="chat-conatiner">
        <h1>React Chat App</h1>
        <input type="text" placeholder='Enter Your Name' value={username} onChange={(e)=>setUsername(e.target.value)} className='user-input' />
       <div className="chat-box">
        {
            chat.map((msg , index)=> (
                <div className='chat-message' key={index}>
                    <strong>{msg.name}</strong> : <em>{msg.text}</em>
                </div>
            ) )
        }

        <div ref={chatEndRef}/>

        <form onSubmit={handelSubmit} className='chat-form'>
            <input type="text" placeholder='Type Message.....' value={message} onChange={(e)=>setMessage(e.target.value)} className='message-input' />
            <button type='submit'>Send</button>
        </form>
       </div>
      </div>
    </div>
  )
}
