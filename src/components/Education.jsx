import React from "react";
import "../Styles/Education.css"; // optional, if you want custom styling

function Education() {
const educationData = [
{
degree: "Bachelor of Technology (B.Tech)",
duration: "Nov 2021 – May 2025",
college: "Andhra Loyola Institute of Engineering and Technology",
specialization: "Computer Science and Engineering",
cgpa: "7.8",
},
{
degree: "Intermediate",
duration: "Jun 2019 – Mar 2021",
college: "Sri Vengamamba Junior College",
stream: "MPC (Maths, Physics, Chemistry)",
gpa: "82.7",
},
{
degree: "High School",
duration: "Jun 2018 – Mar 2019",
school: "Sri Chaitanya High School",
gpa: "10.0",
},
];

return ( <div className="education-container"> <h2>Education</h2> <div className="timeline">
{educationData.map((edu, index) => ( <div className="timeline-item" key={index}> <div className="timeline-dot"></div> <div className="timeline-content"> <h3>{edu.degree}</h3> <span className="duration">{edu.duration}</span> <p className="college">{edu.college || edu.school}</p>
{edu.specialization && ( <p> <strong>Specialization:</strong> {edu.specialization} </p>
)}
{edu.stream && ( <p> <strong>Stream:</strong> {edu.stream} </p>
)} <p> <strong>Score:</strong> {edu.cgpa || edu.gpa} </p> </div> </div>
))} </div> </div>
);
}

export default Education;