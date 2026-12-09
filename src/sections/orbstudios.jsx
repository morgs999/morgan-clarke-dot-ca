import HeroHeader from '../components/hero-header.jsx'
import SubHeader from '../components/sub-header.jsx'
import SquareCard from '../components/square-card.jsx'
import WideCard from '../components/wide-card.jsx';
import SideCard from '../components/side-card.jsx';
import SideParallax from '../components/side-parallax.jsx';
import { Container, Row, Col } from 'react-bootstrap';

export default function OrbStudios() {
    const orbText = `
        I manage a professional recording and rehearsal space mixing artistic flair and great gear to help musicians create their masterpieces.  We expanded the space from a art gallery and home studio in July of 2025 and have been in full operation ever since.

        Orb Studios features two expertly designed spaces to suit any artist's creative needs, hand built by Andrew Vargas, Joshua Augusto, and myself.  With a collection of recording equipment and instruments from my 15 year audio engineering career, we give anyone the chance to come in and make a great sounding song.

        
    `
    return (
        <div id="orbstudios" style={{ backgroundColor: 'var(--red)' }}>
            <Container>
                <Row>
                    <HeroHeader title="Orb Studios" color="var(--white)" />
                    <SubHeader subtitle="Co-Owner, Studio Manager, Web Dev" />
                </Row>

                <Row>
                    {/* sticky text */}
                    <div
                        className="orb-sticky d-flex align-items-center justify-content-center"
                        style={{
                            position: 'sticky',
                            top: 0,
                            height: '100svh',
                            paddingBottom: '60px',
                            zIndex: 1,
                            // pointerEvents: 'none',
                        }}
                    >
                        <div
                            className="text-center text-white p-3 md-4"
                            style={{
                                width: 'min(100%, 75%)',
                                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                                backdropFilter: 'blur(3px)',
                            }}
                        >
                            <h2 style={{ fontSize: 'clamp(1.25rem, 5vw, 3.5rem)' }}>
                                Boutique Rehearsal and Recording space in Toronto, Ontario
                            </h2>
                            <h5 
                                className="m-0" 
                                style={{
                                    whiteSpace: 'pre-line',
                                    fontFamily: 'Roboto',
                                    fontSize: 'clamp(0.85rem, 3.6vw, 1.5rem)',
                                    textShadow: 'none',
                                    lineHeight: 1.4 
                                }}>
                                    {orbText}
                            </h5>
                            <a href="https://orbstudios.ca" target="_blank">www.orbstudios.ca</a>


                        </div>
                    </div>

                    {/* sliding studio images */}
                    <div
                        className="d-flex flex-column justify-content-around"
                        style={{ marginTop: '-100svh', minHeight: '220svh' }}>
                        <SideParallax img="/orbstudios1.jpg" side="slideLeft" />
                        <SideParallax img="/orbstudios2.jpg" side="slideRight" />
                        <SideParallax img="/orbstudios3.jpg" side="slideLeft" />
                    </div>
                </Row>
            </Container>
            <div className="my-5" />
        </div>
    );
}