import React, { Component } from "react";

class Component05 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "BMW",
      color: "red",
      year: 1968,
      isChangeColor: false,
    };
    this.timeoutId = null;
  }

  handleChangeColor = () => {
    this.setState((prevState) => ({
      color: "blue",
      isChangeColor: !prevState.isChangeColor,
    }));
  };

  goToGoogle = () => {
    console.log("Preparing to redirect...");
    this.timeoutId = setTimeout(() => {
      window.location.href = "https://www.google.com/";
    }, 5000);
  };

  componentDidMount() {
    console.log("componentDidMount method invoked...");
  }

  componentDidUpdate() {
    console.log("componentDidUpdate method invoked...");
  }

  componentWillUnmount() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  render() {
    return (
      <>
        <p style={{ color: "white", backgroundColor: this.state.color }}>
          Name: {this.state.name}, Year: {this.state.year}
        </p>
        <button onClick={this.handleChangeColor}>Change Color</button>
        <br />
        <br />
        <button onClick={this.goToGoogle}>Go To Google</button>
      </>
    );
  }
}

export default Component05;
