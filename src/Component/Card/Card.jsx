import { useEffect, useState } from 'react';
import data from '../../assets/MovieData'
import './Card.css'

// eslint-disable-next-line react/prop-types
const Card = ({genre}) => {

    let [list, setList] = useState(data);

    useEffect(() => {
        let newlist = data.filter((movie) => (movie.genre.includes(genre)));
        setList(newlist);
    }, [genre])

  return (
    <>
      {list.map((e, index) => (
        <div key={index} className='card-container'>
            <img src={e.image} alt={e.name} />
            <h1>{e.name} ({e.year})</h1>
        </div>
      ))}
    </>
  )
}

export default Card
