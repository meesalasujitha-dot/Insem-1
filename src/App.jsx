import React from "react";
import Card from "./Card"; // importing Card component

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Props Children Example</h2>

      <Card>
        <h3>Profile</h3>
        <p>Name: John Doe</p>
        <p>Role: Frontend Developer</p>
      </Card>

      <Card>
        <h3>Product</h3>
        <img
          src="https://via.placeholder.com/150"
          alt="Sample"
        />
        <p>Sample product description</p>
      </Card>

      <Card>
        <h3>To Do List</h3>
        <ul>
          <li>Complete assignment</li>
          <li>Submit project</li>
          <li>Review notes</li>
        </ul>
      </Card>
    </div>
  );
}

export default App;
