



import React, { useState } from "react";

const LiveInput = () => {
  const [name, setName] = useState("");

  return (
    <div className="live-container">
      <h2>Live Input Update</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Good Morning have a nice day, {name}</h3>
    </div>
  );
};

export default LiveInput;