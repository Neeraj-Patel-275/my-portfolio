import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import "./Skills.css"

function Skills() {
    const navigate =useNavigate()
    return (
        <div className='Skills-Container'>
            <h1>Here are some skils that i aqueire</h1>
            <div className="skill-mini-container">

                <div 
                className="skill-container-box"
                onClick={()=>navigate('/Knowledge')}
                >
                    <p>Comprehensive Knowledge</p>
                </div>
                <div 
                className="skill-container-box"
                onClick={()=>navigate('/Projects')}
                >
                    <p>Project Development</p>
                </div>
            </div>
        </div>
    )
}

export default Skills
// 