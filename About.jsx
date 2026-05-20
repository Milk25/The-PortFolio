import { NavLink } from "react-router-dom";
import photo1 from '../img/photo1.jpeg';
import photo2 from '../img/photo2.jpeg'
import photo3 from '../img/photo3.jpeg'
import photo4 from '../img/photo4.jpeg';
import '../about.css'

function About() {
  return (
    <>
    <img src={photo1} alt="regular pic"></img>
      <img src={photo2} alt="another pic"></img>
      <img src={photo4} alt="pic"></img>
    <img src={photo3} className="pic" alt="yet another pic"></img>
      <div className="container">
        <p>
          Ever since I can remember, I’ve always needed a computer. One day, I
          decided to get one — and it wasn’t long after that I bought a Mac
          Apple computer. Ever since then, I’ve wanted to use it to its full
          potential. So, I decided to take classes at Colorado Technical
          University Online for Computer Science, which I did.
        </p>

        <p>
          Along the way, I thought about branching out and taking a more
          technical approach in software development. I began waking up as early
          as possible to follow tutorials on JavaScript. Before doing that, I
          studied the <em>Head First HTML and CSS</em> book. I can confidently
          revert to HTML5 and CSS3, but JavaScript takes longer to master.
        </p>

        <p>
          My approach was to enroll in Coding Temple — a school with a curriculum
          full of valuable information. I hope to strengthen my overall knowledge
          in the tech field. I also plan to spend more time mastering Version
          Control. To do that, I’ve been following Mosh Hamedani’s tutorials
          while attending my classes. Overall, I believe I’m in good standing.
        </p>

        <p>
          My journey will continue…
        </p>
      </div>

      <footer>
<NavLink to="/">Resume</NavLink>


</footer>
  
    </>
  );
}

export default About;
