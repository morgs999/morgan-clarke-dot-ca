import HeroHeader from '../components/hero-header.jsx';
import SubHeader from '../components/sub-header.jsx';
import SquareCard from '../components/square-card.jsx'
import WideCard from '../components/wide-card.jsx';
import SideCard from '../components/side-card.jsx';
import Song from '../components/song.jsx';
import Spotify from '../components/spotify.jsx';
import Carousel from '../components/carousel.jsx';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function Music() {

    const songs = [
        {
            'file': '/audio/Bad-Dog-MASTER.wav',
            'img': '/hero.jpg',
            'title': 'abc',
            'text': 'def',
        }
    ]

    return(
        <>
        <div id="originalmusic" style={{backgroundColor: 'var(--white)'}}>
            
            <Container>
                <Row>
                    <HeroHeader 
                        title="Original Music"
                        style={{color: 'var(--dark)'}}
                    />
                </Row>

                <Row sm={1} md={1} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                    {songs.map((song) => (
                        <Col key={song.title}>
                            <SideCard
                                img={song.img}
                                title={song.title}
                                text={song.text}
                                />
                            <Song 
                                file={song.file}
                            />
                        </Col>
                        ))}
                </Row>

                <Row>
                    <Col>
                        <Carousel />
                    </Col>
                </Row>
            </Container>
            
        </div>
        </>
    )
}