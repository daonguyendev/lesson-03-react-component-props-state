import React, { Component } from "react";

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: "",
    };
  }

  handleInputChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  handleLogin = (event) => {
    event.preventDefault();
    const { username, password } = this.state;
    if (username === "admin" && password === "12345") {
      alert("Login successful!");
    } else {
      alert("Invalid credentials!");
    }
  };

  render() {
    return (
      <form onSubmit={this.handleLogin}>
        <label htmlFor="username">Username:</label>
        <br />
        <input
          type="text"
          id="username"
          name="username"
          value={this.state.username}
          onChange={this.handleInputChange}
        />
        <br />
        <label htmlFor="password">Password:</label>
        <br />
        <input
          type="password"
          id="password"
          name="password"
          value={this.state.password}
          onChange={this.handleInputChange}
        />
        <br />
        <br />
        <input type="submit" value="Login" />
      </form>
    );
  }
}

export default Login;
