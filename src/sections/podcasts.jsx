import HeroHeader from '../components/hero-header.jsx'
import SubHeader from '../components/sub-header.jsx'
import SquareCard from '../components/square-card.jsx'
import WideCard from '../components/wide-card.jsx';
import SideCard from '../components/side-card.jsx';
import DownloadCounter from '../components/download-counter.jsx';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import {puzzlePodcasts, otherPodcasts} from '../data/podcastsData.jsx';

export default function Podcasts() {
    const dnd = 1500000;
    const dndAndSwakEps = 400;
    const listens = [...puzzlePodcasts, ...otherPodcasts].reduce(
        (sum, podcast) => sum + (podcast.stats?.listeners ?? 0),
        dnd
    )
    const eps = [...puzzlePodcasts, ...otherPodcasts].reduce(
        (sum, podcast) => sum + (podcast.stats?.episodes ?? 0),
        dndAndSwakEps
    )

    return(
        <>
        <div id="podcasts" style={{backgroundColor: 'var(--gold)'}}>
            <Container className="" style={{}}>

                {/* PIAT */}
                <Row>
                    <HeroHeader title="Podcasts" color="var(--white)"/>
                    <DownloadCounter total={listens} type="Downloads"/>
                    <DownloadCounter total={eps} type="Episodes"/>
                    <SubHeader title="Puzzle In A Thunderstorm" subtitle="Audio Engineer, Video Editor"/>
                </Row>
                
                <Row xs={1} sm={1} md={2} lg={3} className="my-3 gx-3 gx-md-5 gy-5">
                    {puzzlePodcasts.map((podcast) => (
                    <Col key={podcast.title}>
                        <SquareCard
                            img={podcast.img}
                            title={podcast.title}
                            text={podcast.text}
                            link={podcast.link}
                            stats={podcast.stats}
                            />
                    </Col>
                ))}
                </Row>
                <Row className="my-3 gx-3 gx-md-5 gy-5">
                    <Col>
                        <SideCard
                            className=""
                            img="/dndcover.jpg"
                            title="DnD Minus"
                            text={`
                                A Dungeons & Dragons podcast that I actually perform on while also handling audio engineering and editing duties.

                                Currently through 3 seasons and several one shot episodes we've kept listeners laughing and crying in equal measure (only because we play so badly).
                            `}
                            link="www.patreon.com/cw/danddminus"
                            stats={{listeners: "1.6 million"}}
                        />
                    </Col>
                </Row>
                <Row className="my-3 gx-3 gx-md-5 gy-5">
                    <Col>
                        <WideCard
                            className=""
                            img="/liveboard.JPG"
                            title="Live Shows"
                            link="www.godawfulmovieslive.com"
                            text={`
                            We have performed live podcast shows in some of the largest cities and skeptical conferences in the world.

                            Including New York, Chicago, Los Angeles, Seattle, London, QED Conference in Manchester we've shared some grand stages with some excellent guests.

                            We have also played on some terrible audio setups and equipment, and that's where I come in.
                            `}
                        />
                    </Col>
                </Row>

                {/* FREELANCE */}

                <Row className="my-5">
                    <SubHeader title="Freelance Editing" subtitle="Audio Editing, Audio Consultation, Audio Engineering"/>
                </Row>
                <Row xs={1} sm={1} md={2} lg={3} className="my-3 gx-3 gx-md-5 gy-5">
                    {otherPodcasts.map((podcast) => (
                    <Col key={podcast.title}>
                        <SquareCard
                            img={podcast.img}
                            title={podcast.title}
                            text={podcast.text}
                            link={podcast.link}
                            services={podcast.services}
                            />
                    </Col>
                ))}
                </Row> 
            </Container>
            <div className="my-5"/>
        </div>
        </>
    )
}