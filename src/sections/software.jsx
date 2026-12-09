import HeroHeader from '../components/hero-header.jsx'
import SubHeader from '../components/sub-header.jsx'
import CarouselCard from '../components/carousel-card.jsx';
import SquareCard from '../components/square-card.jsx'
import WideCard from '../components/wide-card.jsx';
import SideCard from '../components/side-card.jsx';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { komoSoftware, freelanceSoftware } from '../data/softwareData.jsx';

export default function Software() {

    return(
        <>
        <div id="software" className="" style={{backgroundColor: 'var(--slate)'}}>
            
            <Container className="" style={{}}>
                <Row>
                    <HeroHeader title="Software" color="var(--white)"/>
                    <SubHeader title="Komo Dev" subtitle="Software Engineer, Founder"/>
                </Row>

                <Row xs={1} lg={2} className="my-3 gx-3 gx-md-5 gy-5">
                    {komoSoftware.map((soft) => (
                    <Col key={soft.title}>
                        <CarouselCard
                            imgOne={soft.imgOne}
                            imgTwo={soft.imgTwo}
                            imgThree={soft.imgThree}
                            title={soft.title}
                            tech={soft.tech}
                            blurb={soft.blurb}
                            link={soft.link}
                            />
                    </Col>
                ))}
                </Row>

                <Row className="my-3 gx-3 gx-md-5 gy-5">
                        <SubHeader title="Freelance Work" subtitle="Software Engineer"/>
                    <Row className="my-3">
                    <Col className="my-3 gx-3">
                        {freelanceSoftware.map((soft)=>(
                            <SideCard 
                                key={soft.title}
                                img={soft.img}
                                title={soft.title}
                                text={soft.text}
                                link={soft.link}
                                tech={soft.tech}
                            />
                        ))}
                    </Col>
                        </Row>
                </Row>

                <Row className="my-3 gx-3 gx-md-5 gy-5">
                    <Col>
                        
                    </Col>
                </Row>
                
            </Container>
            <div className="my-5"/>
        </div>
        </>
    )
}