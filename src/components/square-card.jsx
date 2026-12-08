import { useState } from 'react';
import { Button, Card, Fade } from 'react-bootstrap';

export default function SquareCard({img, title, text, link, stats, services}){
    const [show, setShow] = useState(false);
    return(
        <>

        <Card 
            className="rounded-0 border-0 shadow-lg h-100" 
            style={{
                color: 'white', 
                backgroundColor: 'var(--red)',
            }}>

            <div className="position-relative">
                <Card.Img className="rounded-0" style={{}} variant="top" src={img} />

                <Fade in={show} mountOnEnter unmountOnExit>
                    <Card.ImgOverlay 
                        className="rounded-0 d-flex flex-column align-items-center justify-content-center text-center overflow-auto"
                        style={{ backgroundColor: 'color-mix(in srgb, var(--dark) 90%, transparent)', color: 'var(--white)'}}
                    >
                        <Card.Text className="lato">{text}</Card.Text>
                        {link && (
                    <Card.Link href={`https://${link}`} target="_blank">
                        {link}
                    </Card.Link>
                )}
                    </Card.ImgOverlay>
                </Fade>
            </div>

            <Card.Body>
                <Card.Title style={{letterSpacing: '7.5px'}}><h4>{title}</h4></Card.Title>
                
                {stats?.listeners && (
                    <Card.Text className="montserrat">
                        Over
                        {stats.listeners.toLocaleString('en',{
                            notation: 'compact',
                            compactDisplay: 'long',
                            maximumFractionDigits: 2
                        })}
                         Lifetime Downloads
                    </Card.Text>
                )}
                {stats?.episodes && (
                    <Card.Text className="montserrat">
                        Over {stats.episodes} Episodes
                    </Card.Text>
                )}
                {services && (
                    <Card.Text>
                        Services: {services}
                    </Card.Text>
                )}
            </Card.Body>
                <Button 
                    variant="outline-dark"
                    style={{backgroundColor: 'var(--dark)', color: 'var(--white)', borderRadius: '0'}}
                    onClick={() => setShow(!show)}>
                    {show ? 'Less Info' : 'More Info'}
                </Button>
            
        </Card>

        </>
    )
}