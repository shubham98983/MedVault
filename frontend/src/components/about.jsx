import React from "react";

export const About = (props) => {
  return (
    <section id="about">
      <div className="container">

        <div className="about-heading">
          <h2>About Us</h2>

          <p>
            {props.data ? props.data.paragraph : "Loading..."}
          </p>
        </div>

        

       

      </div>
    </section>
  );
};