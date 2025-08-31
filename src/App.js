import './App.css';
import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Home from './Component/MyFlex/Home.jsx';
import Movies from './Component/Movies/Movies.jsx';

function App() {
  

  return (
    <>
      <BrowserRouter>
        <nav>
            <h1>My<span>Flix</span></h1>
            <ul className='menu'>
                <li><Link to="/" className='active'>Home</Link></li>
                <li><Link to="/action">Action</Link></li>
                <li><Link to='/horror'>Horror</Link></li>
                <li><Link to='/romance'>Romance</Link></li>
                <li><Link to='/triller'>Triller</Link></li>
                <li><Link to='/drama'>Drama</Link></li>
                <div className='sign-btn'>
                    <button>SignIn</button>
                    <button>SingUp</button>
                </div>
            </ul>
        </nav>
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/action" element={<Movies genre="Action" />}/>
            <Route path="/horror" element={<Movies genre="Horror"/>}/>
            <Route path="/romance" element={<Movies genre="Romance" />}/>
            <Route path="/triller" element={<Movies genre="Thriller" />}/>
            <Route path="/drama" element={<Movies genre="Drama"/>}/>
        </Routes>
      </BrowserRouter>  
    </>
  );
}

export default App;
