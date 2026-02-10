import React from "react";
import { ALL_PNV_TEACHERS } from "./teachers.js";

// NO change to perform here...
export function User(user) {
  return (
    <div id="user" data-testid="user">
      <h2>
        {user.firstName} {user.lastName}{" "}
      </h2>
      <p> {user.title}</p>
      <p> {user.UniqueTitle}</p>
    </div>
  );
}

function App() {
  return (
    <div id="app">
      <h1>PNV Team !!</h1>
      <p>Here are some PNV trainers and educators, do you know them?</p>
      {ALL_PNV_TEACHERS.map((teacher,boy, index) => (
        <User  /// Rendering to List by CSS teacher
          firstName={teacher.firstName}
          lastName={teacher.lastName}
          title={teacher.title}
          UniqueTitle={boy.title}
          key={index}
        /> 
      ))};
      
    </div>
  );
}

export default App;
