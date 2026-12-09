import { Button, Card, Row, Col, OverlayTrigger, Tooltip } from 'react-bootstrap'

export default function SideCard({img, title, text, link, stats, tech}) {

    return(
        <>
            <Card 
                className="rounded-0 border-0 shadow-lg my-5"
                style={{
                    color: 'white',
                    backgroundColor: 'var(--dark)'
                }}>

                <Row className="">

                    <Col md lg="4">
                        <Card.Img 
                            className="rounded-0"
                            style={{
                                minHeight: '30vh',
                                maxHeight: '45vh', 
                                objectFit: 'contain'
                            }}
                            src={img}/>
                    </Col>

                    <Col lg="8">
                        <Card.Body
                            className=""
                            style={{
                                borderRight: '5px solid var(--white)',
                                borderTop: '5px solid var(--white)',
                                margin: '20px'
                            }}
                        >
                            <Card.Title style={{letterSpacing: '7.5px'}}>
                                <h2>{title}</h2>
                            </Card.Title>
                            {tech && (
                                <div className="fs-2 d-flex flex-wrap gap-3 mb-3">
                                    {tech.map((item) => (
                                        <OverlayTrigger
                                            key={item.text}
                                            placement="top"
                                            overlay={<Tooltip>{item.text}</Tooltip>}
                                        >
                                            <span tabIndex={0} aria-label={item.text}>
                                                {item.icon}
                                            </span>
                                        </OverlayTrigger>
                                    ))}
                                </div>
                            )}
                            <Card.Text style={{whiteSpace: 'pre-line', fontFamily: 'Montserrat'}}>
                                {text}
                            </Card.Text>
                            {stats?.listeners && (
                                <Card.Text className="bebas-neue">
                                    Over {stats.listeners} Lifetime Downloads
                                </Card.Text>
                            )}
                            {stats?.episodes && (
                                <Card.Text className="">
                                    {stats.episodes} Episodes
                                </Card.Text>
                            )}
                            <Card.Link className="montserrat" href={`https://${link}`} target="_blank">
                                {link}
                            </Card.Link>
                        </Card.Body>
                    </Col>

                </Row>

            </Card>
        </>
    )
}