import React from "react";

export const Team = (props) => {
  return (
    <section id="team">
      <div className="container">

        <div className="section-title text-center">
          <h2>Meet the Founder</h2>

          <p>
            Hi! I'm <strong>Shubham Garg</strong>, the founder and lead developer
            of MediVault. My goal is to simplify healthcare record management by
            building a secure, intelligent, and user-friendly platform that
            helps individuals access and share their medical records with
            confidence. Every feature in MediVault is designed with privacy,
            simplicity, and real-world usability in mind.
          </p>
        </div>

        <div className="founder-card">

          {props.data
            ? props.data.map((d, i) => (
                <div key={i} className="founder-content">

                  <div className="founder-image">
                    <img
                      src={d.img}
                      alt={d.name}
                      className="team-img"
                    />
                  </div>

                  <div className="founder-info">

                    <h3>{d.name}</h3>

                    <span>{d.job}</span>

                    <p>
                      Passionate about full-stack development, artificial
                      intelligence and Data-Science, I built MediVault to
                      bridge the gap between healthcare and technology. My
                      mission is to make managing medical records easier,
                      smarter, and more secure for everyone.
                    </p>

                  </div>

                </div>
              ))
            : "Loading..."}

        </div>

      </div>
    </section>
  );
};