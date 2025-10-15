import React from 'react';
import { Link } from 'react-router-dom';

const Homepage3 = () => {
  return (
    <div>
      <h1>welcome home page 3</h1>
       <Link to="/home4">
      <button>Homepage4</button>
      </Link>
    </div>
  );
}

export default Homepage3;
