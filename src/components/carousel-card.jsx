import { Button, Card, Carousel } from 'react-bootstrap';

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
                        <img
                            className="d-block w-100"
                            src={src}
                            alt={`${title} slide ${index + 1}`}
                            style={{
                                aspectRatio: '16 / 9',
                                objectFit: 'contain',
                                backgroundColor: 'black',
                            }}
                        />
                    </Carousel.Item>
                ))}
            </Carousel>

            <Card.Body>
                <Card.Title style={{letterSpacing: '7.5px'}}><h4>{title}</h4></Card.Title>
                
                <Card.Text className="bebas-neue fs-4">
                    {tech}
                </Card.Text>

                <Card.Text 
                    className="montserrat"
                    style={{whiteSpace: 'pre-line'}}    
                >
                    {blurb}
                </Card.Text>
            
                <Card.Link className="montserrat">
                    {link}
                </Card.Link>
            </Card.Body>
            
        </Card>
    )
}