import './Home.css'

const Home = () => {
  return (
    <div className="container">
        <div className='card'>
            {/* <img className='banner' src="https://m.media-amazon.com/images/S/pv-target-images/437adac32025df950e1bed4cfcb5d11f2e62cbb3101995f5a0fd0ed90961ceee.jpg" alt="" /> */}
            <div className='banner-content'>
                <h1>The Legend of Ochi </h1>
                <div className='banner-rating'>
                    <p>IMDb 5.8</p>
                    <p>
                        {/* <img src={duration} alt="" /> */}
                        1h 35m</p>
                    <p>2025</p>
                </div>
                <p className='description'>In a remote village on the island of Carpathia, a shy girl is raised to fear an elusive animal species known as ochi. But when she discovers a wounded baby ochi has been left behind, she escapes on a quest to bring him home.</p>
                <ul className='banner-genre'>
                    <li>Kids</li>
                    <li>Adventure</li>
                    <li>Science Fiction</li>
                    <li>Fantasy</li>
                </ul>
                <div className='banner-button'>
                    <button>
                        <i className='bx  bx-play'  ></i> Play
                    </button>
                    <button>Read More</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home
