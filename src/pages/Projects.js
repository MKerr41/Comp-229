/*
  File: Projects.js
  Author: Mason Kerr
  Student ID: 301517873
  Date: September 23
  Description: Projects page
*/

import demo1 from "../assets/MazeDemo.PNG";
import demo2 from "../assets/GraphDemo.PNG";
import demo3 from "../assets/Portfolio.PNG";

function Projects() {
  return (
    <div className="page">
      <h2>Projects</h2>

      <div className="projectCard">
        <div className="projectImage">
          <img src={demo1} alt="maze game" height="200" />
        </div>
        <p>
          Created a maze game in Python with a unique control scheme. Only part of the maze can be seen at a time,
          and more is revealed by moving the window, as the maze is scaled to the desktop while the window is smaller.
        </p>
      </div>

      <div className="projectCard">
        <div className="projectImage">
          <img src={demo2} alt="probability graph" height="200" />
        </div>
        <p>
          Created a Monte Carlo simulation in R to determine the probability of various events in a digital card game.
        </p>
      </div>

      <div className="projectCard">
        <div className="projectImage">
          <img src={demo3} alt="portfolio website" height="200" />
        </div>
        <p>
          Designed and implemented a SQL database for a digital storefront. Built queries to handle inventory, sales, and reporting.
        </p>
      </div>
    </div>
  );
}

export default Projects;
