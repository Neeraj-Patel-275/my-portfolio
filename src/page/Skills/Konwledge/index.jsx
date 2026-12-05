import React from 'react'
import { useState } from 'react';
import "./Knowledge.css"

const Knowledge = () => {

  const [visibleIndex, setVisibleIndex] = useState(0);

  const KnowledgeData = [
    "I have successfully completed a comprehensive BASIC COMPUTER COURSE, equipping me with essential skills in computer operations, software applications, and digital literacy. This foundational training has enhanced my proficiency in navigating technology, empowering me to contribute effectively in various professional environments.",
    "I have developed a strong proficiency in HTML, CSS, and JAVASCRIPT, allowing me to design and build dynamic, user-friendly websites. My expertise includes crafting responsive layouts, implementing interactive features, and optimizing web performance. I am committed to creating visually appealing and functional web experiences that effectively meet user needs and industry standards.",
    "As a passionate web developer, I am currently honing my skills in REACT.JS, a powerful library for building dynamic user interfaces. I’ve designed and developed a fully functional website that reflects my commitment to creating seamless user experiences.Through my projects, I strive to combine creativity with technical expertise, delivering solutions that are not only visually appealing but also highly efficient. Explore my portfolio to see my work and the innovative approaches I take to web development.",
  ]

  const handleClick = (index) => {
    setVisibleIndex(++index);
    if (index === KnowledgeData.length) {
      Reset()
      return 0;
    }
  };
  const Reset =()=>{
    setVisibleIndex(0)
  }

  return (
    <div>
      <div className="knowledge-main-container">
        {KnowledgeData.map((KnowledgeData, index) => (
          <div
            key={index}
            // className="knowledge-container"
            onClick={() => handleClick(index)}knowledge-container
            style={{ display: index === visibleIndex ? 'block' : 'none' }}
          >
            <h1 className="knowledge-container">{index +1}. {KnowledgeData}</h1>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Knowledge
