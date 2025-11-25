function Home() {
  return <h1>Home Page</h1>;
}

export default Home;

// import logo from '../../assets/logo.svg';
// import './Home.css';

// function Home() {
//   return (
//     <div className="Home">
//       <header className="Home-header">
//         <img src={logo} className="Home-logo" alt="logo" />
//         <p>
//           Edit <code>src/pages/home/Home.js</code> and save to reload.
//         </p>
//         <a
//           className="Home-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default Home;

// import React, { useState } from 'react';
// import './App.css';

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
//       <h1>Welcome to My Simple React App</h1>
//       <p>You clicked the button {count} times</p>
//       <button onClick={() => setCount(count + 1)}>
//         Click Me
//       </button>
//     </div>
//   );
// }

// export default App;

// import React, { useEffect, useState } from 'react';
// import './App.css';

// function App() {
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     fetch('http://localhost:5000/api/message')
//       .then(res => res.json())
//       .then(data => setMessage(data.message))
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
//       <h1>React + Node.js Example</h1>
//       <p>Message from backend: {message || 'Loading...'}</p>
//     </div>
//   );
// }

// export default App;
