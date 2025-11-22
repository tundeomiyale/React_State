// src/App.js

import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Cristiano Ronaldo",
        bio: "GOAT of football. Five-time Ballon d'Or winner, prolific goal scorer, and global icon.",
        imgSrc:
          "https://b.fssta.com/uploads/application/soccer/headshots/885.png",
        profession: "Footballer",
      },
      shows: false,
      timeSinceMount: 0,
    };

    this.toggleProfile = this.toggleProfile.bind(this);
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleProfile() {
    this.setState((prev) => ({ shows: !prev.shows }));
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={styles.app}>
        {/* <h1>React Class Component Checkpoint</h1> */}
        <button onClick={this.toggleProfile} style={styles.button}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={styles.card}>
            <img src={person.imgSrc} alt={person.fullName} style={styles.img} />
            <h2>{person.fullName}</h2>
            <p>
              <strong>Profession:</strong> {person.profession}
            </p>
            <p>
              <strong>Bio:</strong> {person.bio}
            </p>
          </div>
        )}

        <p style={{ marginTop: "20px" }}>
          ⏱ Component mounted for: <strong>{timeSinceMount}</strong> seconds
        </p>
      </div>
    );
  }
}

const styles = {
  app: {
    textAlign: "center",
    padding: "2rem",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f0f4f8",
    minHeight: "100vh",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: {
    marginTop: "2rem",
    padding: "1.5rem",
    borderRadius: "8px",
    backgroundColor: "#fff",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    display: "inline-block",
    textAlign: "left",
  },
  img: {
    width: "100%",
    maxWidth: "200px",
    borderRadius: "8px",
    marginBottom: "1rem",
  },
};

export default App;
