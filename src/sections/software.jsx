import HeroHeader from '../components/hero-header.jsx'
import SubHeader from '../components/sub-header.jsx'
import SquareCard from '../components/square-card.jsx'
import WideCard from '../components/wide-card.jsx';
import SideCard from '../components/side-card.jsx';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function Software() {

    const software = [
        {
            "img": 'null',
            "title": 'a',
            "text": 'c',
            "link": 'e',
        },
        {
            "img": 'null',
            "title": 'b',
            "text": 'd',
            "link": 'f',
        },
    ];

    return(
        <>
        <div id="software" className="" style={{backgroundColor: 'var(--slate)'}}>
            
            <Container className="" style={{}}>
                <Row>
                    <HeroHeader title="Software" color="var(--white)"/>
                    <SubHeader title="Komo Dev" subtitle="Software Engineer, Founder"/>
                </Row>

                <Row sm={1} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                    {software.map((soft) => (
                    <Col key={soft.title}>
                        <SideCard
                            img={soft.img}
                            title={soft.title}
                            text={soft.text}
                            link={soft.link}
                            />
                    </Col>
                ))}
                </Row>

                <Row className="my-3 gx-3 gx-md-5 gy-5">
                    <Col>
                        
                    </Col>
                </Row>

                <Row className="my-3 gx-3 gx-md-5 gy-5">
                    <Col>
                        
                    </Col>
                </Row>
                
            </Container>
        </div>
        </>
    )
}