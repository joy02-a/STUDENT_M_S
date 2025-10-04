import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import './Admin.css'
import {io} from 'socket.io-client'
const socket = io("http://localhost:8000")

export default function Admin() {
    const BASE_URL = import.meta.env.VITE_BACKEND_URL
    // console.log("backend url ", `${BASE_URL}/getDescrip`)

    const[descriptions, setDescriptions] = useState([])
    
    const fetchData = async () => {
        try {
            const Descriptions = await axios.get(`${BASE_URL}/getDescrip`)
            console.log("descrip seuccess === > ", Descriptions.data)
            // setDescriptions(Descriptions.data.data)
        } catch (error) {
            console.log("descrip get error => ", error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])
    
    

    return (
        <div className='admin_container'>
            <header className='header'>
                <h1>Teachers</h1>
                <h1>Students</h1>
            </header>


            <div className='create_chat'>
                <div className='chat_field'>
                    <input type="text" />
                    <button>create chat</button>
                </div>
                <p className='error'>error is required hello friend</p>
            </div>


            <footer className='footer'>
                <div className='groups'>
                    <div className='group_container'>
                        <div className='group_content'>
                            <p className='content'>content</p>
                            <textarea name="" id="" className='save_input'></textarea>
                        </div>
                        <div className='group_buttons'>
                            <button className='delete'>Delete</button>
                            <button className='su'>Save</button>
                            <button className='view'>View</button>
                        </div>
                    </div>
                </div>
                <div className='chats'>
                    <div className='chats_header'>chats header</div>
                    <div className='main_chats'>
                        {/* {
                            chat.map((m, i) => (
                                <p key={i}>{m}</p>
                            ))
                        } */}
                        hello main chats
                    </div>
                    <div className='chats_footer'>
                        <textarea className="messageInput" placeholder="Type a message..." type="text"></textarea>
                        <button>Send</button>
                    </div>
                </div>
            </footer>
        </div>
    )
}
