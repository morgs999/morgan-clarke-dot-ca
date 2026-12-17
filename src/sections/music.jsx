import HeroHeader from '../components/hero-header.jsx';
import SubHeader from '../components/sub-header.jsx';
import SquareCard from '../components/square-card.jsx'
import WideCard from '../components/wide-card.jsx';
import SideCard from '../components/side-card.jsx';
import Song from '../components/song.jsx';
import Spotify from '../components/spotify.jsx';
import SpotifyCard from '../components/spotify-card.jsx';
import Carousel from '../components/carousel.jsx';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { songs, credits } from '../data/songData.jsx';

export default function Music() {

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

                            <Song
                                file={song.file}
                                title={song.title}
                                genre={song.genre}
                            />

                        </Col>
                    ))}
                </Row>

                <Row xs={1} sm={1} md={2} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                        {credits.map((credit)=>(
                    <Col key={credit.id}>
                        
                            <SpotifyCard
                                id={credit.id}
                                credits={credit.credits}
                            />


                    </Col>
                        ))}
                </Row>
            </Container>
            
        </div>
        </>
    )
}