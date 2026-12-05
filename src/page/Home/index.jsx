import './home.css';
import Footer from '../../components/Footer';
import picture from "../../assets/myImage.jpg";

function Home() {
    return (
        <div>
            <div className="maincontainer">
                <div className="image">
                    <img src={picture} alt="profile" />
                    <div className="container">
                        <h1>Neeraj Patel</h1>
                    </div>
                </div>
                <div className="container2">
                    <p className='mySelf'>
                        <h1> Welcome to My Profile</h1>
                        <p>
                            Hello! I’m Neeraj Ajay Patel, currently in my first year of pursuing a Masters of Computer Applications (MCA) at Hiray College. My studies have provided me with a strong foundation in programming, web development, database management, and software engineering.
                        </p>


                        <p>
                            In addition to my coursework, I work on personal projects, such as a food delivery website using React.js, which helps me apply my knowledge practically. I continuously seek opportunities to expand my skills through online courses and collaborative projects.
                        </p>
                        <p>You can explore more in about</p>

                       <p> Thank you for visiting my profile!</p>
                    </p>
                </div>
            </div>
        </div>

    );
}

export default Home;
