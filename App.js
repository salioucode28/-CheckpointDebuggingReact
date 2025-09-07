// src/App.js
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Omar Ndiaye",
        bio: "Passionate about coding and learning new tech 🚀",
       imgSrc : "https://tse2.mm.bing.net/th/id/OIP.Z306v3XdxhOaxBFGfHku7wHaHw?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",

        profession: "Fullstack Developer",
      },
      shows: false,
      elapsed: 0, // seconds since mount
    };
    this.intervalId = null;
  }

  componentDidMount() {
    // Start a 1s timer to track time since mount
    this.intervalId = setInterval(() => {
      this.setState((prev) => ({ elapsed: prev.elapsed + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clean up the timer
    clearInterval(this.intervalId);
  }

  toggleShow = () => {
    this.setState((prev) => ({ shows: !prev.shows }));
  };

  render() {
    const { Person, shows, elapsed } = this.state;

    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <div style={{ width: 360, textAlign: "center" }}>
          <button
            onClick={this.toggleShow}
            style={{
              padding: "10px 16px",
              borderRadius: 12,
              border: "1px solid #ddd",
              cursor: "pointer",
            }}
          >
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {shows && (
            <div
              style={{
                marginTop: 20,
                padding: 20,
                border: "1px solid #eee",
                borderRadius: 16,
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
              }}
            >
              <img
                src={Person.imgSrc}
                alt={Person.fullName}
                style={{ width: 160, height: 160, borderRadius: "50%", objectFit: "cover" }}
              />
              <h2 style={{ margin: "12px 0 6px" }}>{Person.fullName}</h2>
              <p style={{ margin: "6px 0 12px", color: "#444" }}>{Person.bio}</p>
              <h4 style={{ margin: 0, color: "#666" }}>{Person.profession}</h4>
            </div>
          )}

          <p style={{ marginTop: 16 }}>
            ⏱ Time since component mounted: <b>{elapsed}</b> second(s)
          </p>
        </div>
      </div>
    );
  }
}

export default App;
