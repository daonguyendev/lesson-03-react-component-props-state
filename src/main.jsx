import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// const greeting = React.createElement("h1", {className: "title"}, "Hello Aptechies");
// const items = ["JavaScript", "ECMAScript", "TypeScript"];
// const programmingLanguages = React.createElement(
//   "h2",
//   { className: "title" },
//   React.createElement(
//     "ul",
//     { className: "menu" },
//     items.map((coding, i) => React.createElement("li", { key: i }, coding))
//   )
// );

// const list = (
//   <>
//     <h2 className="title">Programming Languages</h2>
//     <ul>
//       <li>JavaScript</li>
//       <li>ECMAScript</li>
//       <li>TypeScript</li>
//     </ul>
//   </>
// );

createRoot(document.getElementById("root")).render(<App />);

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <App />
//     {greeting}
//     {programmingLanguages}
//     {list}
//   </StrictMode>
// );
