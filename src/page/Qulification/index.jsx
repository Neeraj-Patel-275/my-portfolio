
import React from "react";
import "./Qualification.css";

function Qualification() {

    const qualifications = [
        {
            id: "01",
            level: "SECONDARY EDUCATION",
            title: "10th Standard(SSC)",
            school: "R.K. English High School",
            location: "Nallasopara (East)",
            description:
                "Completed secondary education and developed strong communication and critical thinking abilities."
        },
        {
            id: "02",
            level: "HIGHER SECONDARY",
            title: "12th Standard(HSC)",
            school: "Lokmanya Junior College",
            location: "Bhayander (East)",
            description:
                "Completed higher secondary education and gained knowledge across various subjects while developing writing skills."
        },
        {
            id: "03",
            level: "UNDERGRADUATE",
            title: "Bachelor of Computer Applications(BCA)",
            school: "Reena Mehta Degree College",
            location: "Borivali (West)",
            description:
                "Completed BCA, focusing on programming, computer applications, and analytical skills."
        }
    ];

    return (
        <section className="Qualification">

            <div className="qualification-content">

                <header className="qualification-header">
                    <span className="qualification-subtitle">
                        MY ACADEMIC BACKGROUND
                    </span>

                    <h1>My Qualifications</h1>

                    <p>
                        My educational journey and academic achievements.
                    </p>
                </header>

                <div className="qualification-container">

                    {qualifications.map((item) => (

                        <article
                            className="qualification-box"
                            key={item.id}
                        >

                            <div className="qualification-card-top">
                                <span className="qualification-number">
                                    {item.id}
                                </span>

                                <span className="qualification-level">
                                    {item.level}
                                </span>
                            </div>

                            <div className="qualification-details">

                                <h2 className="qualification-title">
                                    {item.title}
                                </h2>

                                <h3 className="qualification-school">
                                    {item.school}
                                </h3>

                                <p className="qualification-location">
                                    {item.location}
                                </p>

                                <div className="qualification-divider"></div>

                                <p className="qualification-description">
                                    {item.description}
                                </p>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Qualification;