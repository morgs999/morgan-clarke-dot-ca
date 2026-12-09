import { Button, Card, Carousel, OverlayTrigger, Tooltip } from 'react-bootstrap';

export default function CarouselCard({imgOne, imgTwo, imgThree, title, tech, blurb, link, visitors}){
    return(
        <Card className="rounded-0 border-0 shadow-lg h-0"
            style={{
                color: 'var(--white)',
                backgroundColor: 'var(--slate)'
            }}
        >
            <Carousel>
                {[imgOne, imgTwo, imgThree].map((src, index) => (
                    <Carousel.Item key={index}>
                        <video
                            className="d-block w-100"
                            src={src}
                            alt={`${title} slide ${index + 1}`}
                            style={{
                                aspectRatio: '16 / 9',
                                objectFit: 'contain',
                                backgroundColor: 'black',
                            }}
                            autoPlay
                            muted
                            loop
                            playsInline
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            <Card.Body>
                <Card.Title style={{letterSpacing: '4.5px'}}><h4 style={{color: 'var(--red)'}}>{title}</h4></Card.Title>
                
                <div className="fs-2 d-flex flex-wrap gap-3 mb-3">
                    {tech.map((item) => (
                        <OverlayTrigger
                            key={item.text}
                            placement="top"
                            overlay={<Tooltip>{item.text}</Tooltip>}
                        >
                            <span style={{color: 'var(--gold)'}} tabIndex={0} aria-label={item.text}>
                                {item.icon}
                            </span>
                        </OverlayTrigger>
                    ))}
                </div>

                <Card.Text 
                    className="montserrat"
                    style={{whiteSpace: 'pre-line'}}    
                >
                    {blurb}
                </Card.Text>
            
                <Card.Link className="montserrat" href={`https://${link}`} target="_blank">
                    {link}
                </Card.Link>
            </Card.Body>
            
        </Card>
    )
}