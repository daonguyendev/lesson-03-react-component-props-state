import React, { Component } from "react";

class Component04 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: 2,
      name: "Tèo",
    };
  }

  render() {
    setTimeout(() => {
      this.setState({ id: 3, name: "Tý" });
    }, 5000);

    return (
      <>
        <p>Id: {this.state.id}</p>
        <p>Name: {this.state.name}</p>
      </>
    );
  }
}

export default Component04;
