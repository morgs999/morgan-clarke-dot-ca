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
import { beats, mixes, gameScores, filmScores, podcastThemes, olympusRecordsSongs } from '../data/songData.jsx';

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


                {/* Film Scores */}
                <Row  lg={1} className="my-3 gx-3 gx-md-5 gy-5">
                    <SubHeader 
                        title="Film Scores"
                    />
                    {filmScores.map((score)=>(
                        <Col key={score.title}>


                            <SideCard
                                title={score.title}
                                img={score.img}
                                text={score.text}
                                link={score.link}
                            />
                            <Song
                                file={score.file}
                                genre={score.genre}
                            />
                        </Col>
                    ))}
                </Row>


                {/* VG Music */}
                <Row sm={1} md={1} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                    <SubHeader 
                        title="Video Game Music"
                    />
                    {gameScores.map((song) => (
                        <Col key={song.title}>

                            <Song
                                file={song.file}
                                title={song.title}
                                genre={song.genre}
                            />

                        </Col>
                    ))}
                </Row>



                {/* Mixes */}
                <Row xs={1} sm={1} md={2} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                    <SubHeader 
                        title="Mixing Work"
                    />
                        {mixes.map((mix)=>(
                    <Col key={mix.id}>
                        
                            <SpotifyCard
                                id={mix.id}
                                credits={mix.credits}
                            />


                    </Col>
                        ))}
                </Row>



                {/* Musical Theatre */}
                <Row  xs={1} className="my-3 gx-3 gx-md-5 gy-5">
                    <SubHeader 
                        title="Musical Theatre Composing"
                    />
                    
                    <Col>
                        <WideCard
                            title="Olympus Records"
                            img="/olympusrecords.jpg"
                            text={`
                                What do you get when you take your standard musical, combine it with five characters from Sophocles’ Greek tragedies, and infuse it all with your favorite memorable elements of the 90s? 
                                
                                You get Olympus Records, a New 90's Rock Greek Tragicomedy, which played as part of The New York International Fringe Festival in the summer of 2015.
                                
                                Honing in on the classic tale of what would happen following the break up of a rock band, Olympus Records proves to be hilariously innovative while providing commentary on the ruthless ways of the music industry.
                                `}
                        />
                        <Row xs={1} md={2} lg={2} className="g-3 mt-3">
                            {olympusRecordsSongs.map((song)=>(
                            <Col key={song.title}>
                            <Song
                                file={song.file}
                                title={song.title}
                                genre={song.genre}
                            />
                            </Col>
                        ))}
                        </Row>
                    </Col>
                    
                    
                    <Col>
                        <WideCard
                                title="Buzzed"
                                img="/buzzedmusical.webp"
                                text={`
                                    An original, over-the-top, pop-rock creature-feature musical satire, for MA14 audiences, and up.

                                    Our World? The late 50’s, Cold War. Rock and Roll is coming AND the threat of the bomb. Worse yet – Bees have stopped mating, crisis ensues, and our heroes must step up!

                                    BUZZED! is a perfect match for comedy leaning venues, late-night stages and festivals, featuring 16 original tunes from four fab composers and book and lyrics by ace storyteller, Cj Critt.
                                    `}
                                link="https://cjcritt.com/buzzed/"
                        />
                   
                    </Col>

                    <Col>
                    
                        <WideCard
                                title="Rhys and Jayne"
                                text={`
                                    Combining STOMP and Shakespeare's Romeo & Juliet, this musical is created entirely by Morgan Clarke, and includes singing and drumming in equal measure.

                                    Rhys is a street kid who hopes for a better life; Jayne is a rich kid who see more than what she has.

                                    When they meet, will their differences drive them apart, or will they sync up in rhythm?
                                    `}
                                link=""
                        />
                    
                    </Col>
                </Row>


                {/* Instrumentals */}
                <Row sm={1} md={1} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                    <SubHeader 
                        title="Beats & Instrumentals"
                    />
                    {beats.map((song) => (
                        <Col key={song.title}>

                            <Song
                                file={song.file}
                                title={song.title}
                                genre={song.genre}
                            />

                        </Col>
                    ))}
                </Row>

                

                

                {/* Podcasts */}
                <Row sm={1} md={1} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                    <SubHeader 
                        title="Podcast Music"
                    />
                    {podcastThemes.map((song) => (
                        <Col key={song.title}>

                            <Song
                                file={song.file}
                                title={song.title}
                                genre={song.genre}
                            />

                        </Col>
                    ))}
                </Row>

                

                
            </Container>
            
        </div>
        </>
    )
}