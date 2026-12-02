
import React, { useState } from 'react'
import { Container, Row, Col, Card, Nav, Carousel } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../Styles/Common.css'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';



function MovieItem() {
    // Movies by language
    const moviesByLang = {
        ENGLISH: [
            { title: 'HOBBIT', image: '/Images/hobbit.png', link: '../Pages/Movies.jsx' },
            { title: 'BACK TO THE FUTURE', image: '/Images/back-to-the-future.png', llink: 'https://youtu.be/77vRyWNqZjM' },
            { title: 'JURASSIC PARK', image: '/Images/jurassic_park.png' },
            { title: 'PULSE', image: '/Images/pulse.png' },
            { title: 'SICARIO', image: '/Images/sicario.png' },
            { title: 'STAR WARS', image: '/Images/star_wars.png' },

            { title: 'HOBBIT', image: '/Images/hobbit.png' },
            { title: 'BACK TO THE FUTURE', image: '/Images/back-to-the-future.png' },
            { title: 'JURASSIC PARK', image: '/Images/jurassic_park.png' },
            { title: 'PULSE', image: '/Images/pulse.png' },
            { title: 'SICARIO', image: '/Images/sicario.png' },
            { title: 'STAR WARS', image: '/Images/star_wars.png' }
        ],
        HINDI: [
            { title: '12TH FAIL', image: '/Images/12th_fail.png' },
            { title: 'CHHAAVA', image: '/Images/chhaava (1).png' },
            { title: 'JAAT', image: '/Images/jaat.png' },
            { title: 'THE DIPLOMAT', image: '/Images/the_diplomat.png' },

        ],
        TELUGU: [
            { title: 'COURT', image: '/Images/court.png' },
            { title: 'PUSHPA2', image: '/Images/pushp2.png' },
            { title: 'KALKI', image: '/Images/kalki.png' },
            { title: 'SALAAR', image: '/Images/salaar.png' }
        ],
        TAMIL: [
            { title: 'INDIAN2', image: '/Images/barateeyudu_2.png' },
            { title: 'GOOD BAD UGLY', image: '/Images/good_bad_ugly.png' },
            { title: 'DRAGON', image: '/Images/dragon.png' },
            { title: 'MAHARAJA', image: '/Images/maharaja.png' }
        ],
        MALAYALAM: [
            { title: 'MANJUMMUL BOYS', image: '/Images/manjummul_boys.png' },
            { title: '2018', image: '/Images/2018 (1).png' },
            { title: 'PONMAN', image: '/Images/ponman.png' },
            { title: 'REKHA CHITHRAM', image: '/Images/rekhachithram.png' }
        ]
    }

    // Active language tab
    const [activeLang, setActiveLang] = useState('ENGLISH')

    // Helper to chunk movies into groups of 6
    const chunkArray = (array, size) => {
        const chunkedArr = []
        for (let i = 0; i < array.length; i += size) {
            chunkedArr.push(array.slice(i, i + size))
        }
        return chunkedArr
    }
    const navigate = useNavigate();

    // Current movie groups
    const movieGroups = chunkArray(moviesByLang[activeLang] || [], 6)

    return (
        <>
            <div className="bg-black py-4">
                <div className="movies-container bg-dark py-4">
                    <Container fluid>
                        <div className="d-flex justify-content-between align-items-center mt-2">
                            <h2 className="text-white">MOVIES</h2>
                            <span className="text-white view-all">VIEW ALL &gt;</span>
                        </div>

                        {/* Language Tabs */}
                        <Nav
                            variant="tabs"
                            activeKey={activeLang}
                            onSelect={(selectedKey) => setActiveLang(selectedKey)}
                            className="movie-langs mt-3"
                        >
                            {Object.keys(moviesByLang).map((lang) => (
                                <Nav.Item key={lang}>
                                    <Nav.Link eventKey={lang} className="text-orange">
                                        {lang}
                                    </Nav.Link>
                                </Nav.Item>
                            ))}
                        </Nav>

                        {/* Carousel */}
                        <Carousel
                            interval={null}
                            indicators={false}
                            nextIcon={<span aria-hidden="true" className="carousel-control-next-icon" />}
                            prevIcon={<span aria-hidden="true" className="carousel-control-prev-icon" />}
                            className="mt-3"
                        >
                            {movieGroups.map((group, index) => (
                                <Carousel.Item key={index}>
                                    <Row className="justify-content-center">
                                        {group.map((movie, movieIndex) => (

                                            <Col
                                                xs={6}
                                                sm={4}
                                                md={3}
                                                lg={2}
                                                key={movieIndex}
                                                className="mb-4 d-flex justify-content-center"
                                            >
                                                <Card
                                                    className="movie-card bg-dark text-white border-0"
                                                    style={{ cursor: 'pointer' }}
                                                    onClick={() => navigate(`/movie/${movie.title}`, { state: { movie } })}
                                                >
                                                    <Card.Img
                                                        variant="top"
                                                        src={movie.image}
                                                        alt={`${movie.title} poster`}
                                                    />
                                                    <div className="hover-overlay">
                                                        <button className="read-more">Read More</button>
                                                    </div>
                                                    <Card.Body className="p-0 mt-2 text-center">
                                                        <Card.Title className="movie-title">{movie.title}</Card.Title>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        ))}

                                    </Row>
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </Container>
                </div>
            </div>

            <style>
                {`  
                
                .movie-card {
                        background-color: #0b1622 !important;
                        border-radius: 8px;
                        transition: transform 0.3s ease, box-shadow 0.3s ease;
                        overflow: hidden;
                        height: 100%; 
                        display: flex;
                        flex-direction: column;
                        border: 1px solid #1a2a3a; /* Subtle border */
                    }
                    .movie-card:hover {
                         transform: scale(1.05);
                         box-shadow: 0 0 20px rgba(0, 174, 239, 0.5); /* Blue glow on hover */
                    }
                    .movie-card img {
                        height: auto;
                        width: 100%;
                        aspect-ratio: 2/3; /* Standard movie poster ratio */
                        object-fit: cover;
                        border-radius: 8px 8px 0 0;
                    }
                    .movie-title {
                        font-size: 14px;
                        font-weight: 600;
                        text-align: center;
                        color: white;
                        padding: 8px 0;
                        text-transform: uppercase;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    .movie-hover-card {
                        position: relative;
                    }
                    .hover-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background:(181, 197, 203, 0.85); /* StarFlix blue overlay */
                        color: blue;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-weight: bold;
                        font-size: 16px;
                        opacity: 0;
                        transition: opacity 0.3s ease;
                        border-radius: 8px;
                    }
                    .movie-hover-card:hover .hover-overlay {
                        opacity: 1;
                    }
                    .read-more {
                        padding: 10px 20px;
                        background-color:rgba(214, 112, 16, 1);
                        color: #0b1622;
                        border-radius: 50px;
                        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
                    }
                
                
                `}
                
          </style>
        </>
    )
}

export default MovieItem