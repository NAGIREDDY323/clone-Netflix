import React from 'react'
import Header from '../Components/Header'
import MovieCarousel from '../Components/MovieCarousel'
import MovieItem from '../Components/MovieItem'
import TvShows from '../Components/TvShows'
import Theater from '../Components/Theater'
import Footer from '../Components/Footer'
import TvShowpage from '../Components/TvShowpage';

const Home = () => {
    return (
        <div>
            <Header />
        
            <MovieCarousel />
            <MovieItem />
            <TvShows />
            <TvShowpage />  
            <Theater />
            <Footer/>

        </div>
    )
}

export default Home