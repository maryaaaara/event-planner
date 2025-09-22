import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return React.createElement("div", {className:"event-planner-container"},
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            <section className="description">
                <p>Plan and organize your events effortlessly with Event Planner. From birthdays to cooperate meetings, we got you covered.</p>
                <button className="get-started-button">Get Started</button>
            </section>
            <section className="event_categories">
                <ul>
                    <h2>Social Events:</h2>
                    <li>Birthday</li>
                    <li>Anniversary</li>
                    <li>Wedding</li>
                    <li>Baby showers</li>
                    <li>Graduation</li>
                    <li>Family Reunion</li>
                </ul>
                <ul>
                    <h2>Entertainment Events:</h2>
                    <li>Concerts</li>
                    <li>Music Festivals</li>
                    <li>Film Screenings</li>
                    <li>Comedy shows</li>
                    <li>Art exhibitions</li>
                    <li>Cultural Events</li>
                </ul>
                <ul>
                    <h2>Community Events:</h2>
                    <li>Fundraising</li>
                    <li>Charity galas</li>
                    <li>Voluntary drives</li>
                    <li>Neighborhood black parties</li>
                    <li>Community festivals</li>
                    <li>Cultural Celebrations</li>
                </ul>
            </section>
            <section className="features">
                <h2>Features</h2>
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event and templates</li>
                    <li>Guest list management</li>
                    <li>Real-time collaboration</li>
                    <li>Reminder and notifications</li>
                </ul>
            </section>
            <section className="testimonials">
                <h2>Testimonials</h2>
                <div className= "testimonials">
                    <p><i>Event planner made organizing my wedding a breeze. Highly recommended!</i></p>
                    <p className="author"><i><b>- Emily Johnson</b></i></p>
                </div>
                <div className="testimonials">
                    <p><i>I use Event Planner for all my cooperate events. It save me so much time and effort!</i></p>
                    <p className="author"><i><b>John Smith</b></i></p>
                </div>
            </section>
            <section className="contact">
                <h2>Contact Us</h2>
                <form>
                    <input type="text" placeholder="Name"/>
                    <input type="email" placeholder="Email"/>
                    <textarea placeholder="Message"></textarea>
                    <button className="submit-button">Send</button>
                </form>
            </section>
        </div>
    );
};

export default EventPlanner;