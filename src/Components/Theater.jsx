
import React, { useRef, useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Slider from "react-slick";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Autoplay } from "swiper/modules";

const Theater = () => {
    const trailers = [
        {
            title: "Logan: Director James Mangold Interview",
            time: "2:43",
            video: "https://www.youtube.com/embed/gbug3zTm3Ws",
            thumbnail: "Images/tl.jpg",
        },
        {
            title: "Beauty and the Beast: Official Teaser Trailer 2",
            time: "2:32",
            video: "https://www.youtube.com/embed/e3Nl_TCQXuw",
            thumbnail: "Images/t2.jpg",
        },
        {
            title: "Fast & Furious 8",
            time: "3:11",
            video: "https://www.youtube.com/embed/uisBaTkQAEs",
            thumbnail: "Images/t5.jpg",
        },
        {
            title: "Wonder Woman",
            time: "2:30",
            video: "https://www.youtube.com/embed/1Q8fG0TtVAY",
            thumbnail: "Images/t6.jpg",
        },
        {
            title: "Oblivion: Official Teaser Trailer",
            time: "2:45",
            video: "https://www.youtube.com/embed/XmIIgE7eSak",
            thumbnail: "Images/t3.jpg",
        },
    ];

    const mainSlider = useRef(null);
    const thumbSlider = useRef(null);

    // ✅ useState to hold slider references
    const [nav1, setNav1] = useState(null);
    const [nav2, setNav2] = useState(null);

    // ✅ Link sliders after mount
    useEffect(() => {
        setNav1(mainSlider.current);
        setNav2(thumbSlider.current);
    }, []);

    // Custom Arrows (simple ▲ ▼)
    const PrevArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{ cursor: "pointer", fontSize: "20px", color: "white", textAlign: "center" }}
        >
            ▲
        </div>
    );

    const NextArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{ cursor: "pointer", fontSize: "20px", color: "white", textAlign: "center" }}
        >
            ▼
        </div>
    );

    const mainSettings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: true,
        asNavFor: nav2,
    };

    const thumbSettings = {
        slidesToShow: 4,
        slidesToScroll: 1,
        asNavFor: nav1,
        focusOnSelect: true,
        vertical: true,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 2500,
        pauseOnHover: true,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            { breakpoint: 992, settings: { vertical: false, slidesToShow: 3 } },
            { breakpoint: 768, settings: { vertical: false, slidesToShow: 2 } },
        ],
    };

    return (
        <div className="in-theater-section text-white py-5" style={{ backgroundColor: "#07131f" }}>
            <Container>
                <Row className="align-items-center mb-4">
                    <Col md={6}>
                        <h3 className="fw-bold text-uppercase">In Theater</h3>
                    </Col>
                    <Col md={6} className="text-end">
                        <a href="/trailers" className="text-white-50 fw-semibold text-decoration-none">
                            View All →
                        </a>
                    </Col>
                </Row>

                <Row className="align-items-center">
                    {/* ✅ Main Video Slider */}
                    <Col md={8}>
                        <Slider {...mainSettings} ref={mainSlider}>
                            {trailers.map((t, i) => (
                                <div key={i} className="ratio ratio-16x9">
                                    <iframe
                                        src={t.video}
                                        title={t.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            ))}
                        </Slider>
                    </Col>

                    {/* ✅ Thumbnail Slider */}
                    <Col md={4} className="position-relative">
                        <Slider {...thumbSettings} ref={thumbSlider}>
                            {trailers.map((t, i) => (
                                <div
                                    key={i}
                                    className="d-flex align-items-center mb-3 bg-dark rounded p-2"
                                    style={{ cursor: "pointer" }}
                                >
                                    <img
                                        src={t.thumbnail}
                                        alt={t.title}
                                        style={{
                                            width: "80px",
                                            height: "50px",
                                            objectFit: "cover",
                                            borderRadius: "4px",
                                        }}
                                        className="me-3"
                                    />
                                    <div>
                                        <div className="fw-semibold small text-white">{t.title}</div>
                                        <small className="text-muted">{t.time}</small>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Theater;