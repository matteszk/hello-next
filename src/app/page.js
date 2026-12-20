import React from "react";

function Home() {
  return (
    <>
      <main>
        <h1>Hello Next, it's me, Matthew!</h1>
      </main>
      <footer> Page rendered on {new Date().toLocaleString()}</footer>
    </>
  );
}

export default Home;
