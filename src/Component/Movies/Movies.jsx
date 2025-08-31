import Card from '../Card/Card'
import './Movies.css'

// eslint-disable-next-line react/prop-types
const Movies = ({genre}) => {
  return (
    <div className="background">
      <h1>
        {genre !== 'Drama' ? `${genre} Movies` : genre}
      </h1>
      <div className='movies'>
        <Card genre={genre}/>
      </div>
    </div>
  )
}

export default Movies
