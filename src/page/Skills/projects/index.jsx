import React from 'react';
import './Project.css';

const Projects = () => {
  return (
    <div className="projects-container">
      <h1 className="project-title">E-Commerce Food Delivery Website</h1>
      <h2 className="section-title">Introduction</h2>
      <p>
        The E-Commerce Food Delivery Website is a dynamic React.js application designed to enhance the food ordering experience. Users can explore menus, place orders, and manage their profiles, all while relying solely on local storage for data management. This approach simplifies the architecture, making it ideal for a project without a backend API.
      </p>

      <h2 className="section-title">Key Features</h2>
      <ul className="feature-list">
        <li><strong>User Registration and Authentication:</strong> Secure handling of credentials stored in local storage with session persistence.</li>
        <li><strong>Dynamic Menu Display:</strong> Organized by categories like appetizers, main courses, and desserts.</li>
        <li><strong>Shopping Cart Functionality:</strong> Users can add items to their cart and view the total price before checkout.</li>
        <li><strong>Profile Management:</strong> Users can update personal information and view their order history.</li>
        <li><strong>Local Storage for Data Management:</strong> Quick access to user data, allowing users to return without losing information.</li>
        <li><strong>Responsive Design:</strong> Seamless experience across mobile, tablet, and desktop devices.</li>
        <li><strong>Search and Filter Capabilities:</strong> Quickly search for specific food items or filter by dietary preferences.</li>
        <li><strong>Rating and Review System:</strong> Customers can leave ratings and reviews for their favorite dishes.</li>
        <li><strong>Notifications and Alerts:</strong> Users receive notifications for successful registrations and order confirmations.</li>
      </ul>

      <h2 className="section-title">Technology Stack</h2>
      <ul className="technology-stack">
        <li>Frontend: React.js, HTML, CSS, JavaScript</li>
        <li>State Management: React Context API or React hooks</li>
        <li>Data Storage: Browser local storage</li>
      </ul>

      <h2 className="section-title">Development Approach</h2>
      <ol className="development-steps">
        <li><strong>Planning and Design:</strong> Created wireframes and collected user feedback.</li>
        <li><strong>Implementation:</strong> Developed the application with a focus on component reusability.</li>
        <li><strong>Testing:</strong> Conducted extensive testing to ensure functionality.</li>
        <li><strong>Deployment:</strong> Deployed on a reliable hosting platform.</li>
      </ol>

      <h2 className="section-title">Conclusion</h2>
      <p>
        The E-Commerce Food Delivery Website exemplifies the capabilities of React.js to create a fully functional, user-friendly application. By leveraging local storage, this project offers a streamlined experience while showcasing my frontend development skills.
      </p>
    </div>
  );
};

export default Projects;
