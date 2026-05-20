import image from "../img/image.png";
import React from "react";
import { NavLink } from "react-router-dom";
function Skills2() {
  return (
    <div>
       <article>
        <h2 className="education">Education</h2>
        <p className="dark">
          My education has been fun all along the way. I thrive in doing and
          learning what’s valuable. I learnt many things at Colorado Technical
          University Online. Perhaps my greatest achievement was to use Adobe
          Craft and build and deploy an animal and reference of Africa in its
          GUI. This project was lots of fun. From learning all the different
          aspects of computer hardware to understanding PaaS, SaaS, and other
          environments went well. Computer Science to me is complex in nature
          but yet practical. I love all that it's to it.
        </p>
        <ul>
          <li>
            <a href="https://studentlogin.coloradotech.edu/?v=31&ssid=3&cid=6#/home/active/all">
              <strong>Bachelor of Science in Computer Science</strong>, Colorado
              Technical University Online, 2025
            </a>
          </li>
          <li>
            <a href="https://learn.codingtemple.com/">
              <strong>Coding Temple Boot Camp Certificate</strong>, Coding
              Temple, 2025
            </a>
          </li>
          <li>
            <a href="https://www.theprogrammercoach.com/">
              <strong>Programmers Coach Boot Camp Certificate</strong>,
              Programmers Coach, 2025
            </a>
          </li>
        </ul>
      </article>
      <section>
        <h2 className="experience">Work Experience</h2>
        <p>
          <strong>Customer Service Representative</strong>, Dee's Bait &amp;
          Tackle <em>(2010–2024)</em>
        </p>
        <p className="dark">
          I've been employed or really volunteering for the last 15 years. This
          job has its values. I take care of customer service when needed and
          enjoy assembling fishing hooks.
        </p>

        <p>
          <a href="https://petplaygrounds.com/">
            <strong>Fence Worker</strong>
          </a>
        </p>
        <p className="dark">
          Here in the summer I install fences for dogs. We travel a lot to
          Massachusetts to do our work. It pays the bills. This job is really
          for the strong and hard worker. It's an intensive job!
        </p>
      </section>

      <article>
        <h2>Resources</h2>
        <a href="https://github.com/Milk25/Coding-Temple-Resources.git">
          Coding Resources
        </a>{" "}
        |{" "}
        <a href="https://github.com/Milk25/Coding-Resources-2.git">
          Coding Resources 2
        </a>
        <p className="dark">
          Here I posted GitHub links to my work from Coding Temple. I use these
          resources to learn Python and JavaScript.
        </p>
      </article>

      <article>
        <h2>My Coding Expertise</h2>
        <a href="https://github.com/Milk25/Quantum2024.git">Quantum</a> |{" "}
        <a href="https://github.com/Milk25/Gustavo-Rojas.git">Gustavo Rojas</a>
        <p className="dark">Here I have work done for a friend and customer.</p>
      </article>

      <article>
        <h2>Colorado Technical University Online Awards</h2>
        <img src={image} alt="University awards" className="award-image" />

        <h3>
          Throughout my years here, I’ve maintained a GPA of 3.38 and earned the
          Presidential and Dean’s List awards several times.
        </h3>
        <h3>
          I’ve dedicated time to learning Computer Science and kept a high grade
          average of mostly A’s.
        </h3>
      </article>

      <footer>
        <NavLink to="/about">About</NavLink> |{" "}
        <NavLink to="/contact">Contacts</NavLink>
      </footer>
    </div>
  );
}

export default Skills2;
