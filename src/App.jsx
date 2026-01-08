import React from "react";
import "./App.css";
import Card from "./components/Card/Card";

function App() {
  return (
    <div className="app-container">
      <h1 className="title">Products</h1>
      <div className="cards-grid">
  
        <Card bgColor="#C5C5C5" btnColor="#8E8E8E" />
        <Card bgColor="#61A5FF" btnColor="#FFC700" />
        <Card bgColor="#D08BFF" btnColor="#00E5FF" />

        <Card bgColor="#FF99FF" btnColor="#FFED00" />
        <Card bgColor="#C5C107" btnColor="#00FFAD" />
        <Card bgColor="#5CFF42" btnColor="#FFB800" />
      </div>
    </div>
  );
}

export default App;