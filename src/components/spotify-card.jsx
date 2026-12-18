import { Button, Card, Row, Col, OverlayTrigger, Tooltip } from 'react-bootstrap'
import Spotify from './spotify.jsx';

export default function SpotifyCard({id, credits}) {

    return(
        <Card 
            className="rounded-5 border-0 shadow-lg my-5"
            style={{color: 'white',
                    backgroundColor: 'var(--dark)'}}
        >

                <iframe 
                    data-testid="embed-iframe" 
                    style={{borderRadius:"20px"}} 
                    src={`https://open.spotify.com/embed/album/${id}`}
                    width="100%" 
                    height="352" 
                    frameBorder="0" 
                    allowFullScreen="" 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy"
                />
                <Card.Body
                    className="rounded-5 shadow-lg"
                    style={{
                        color: 'var(--white)',
                        backgroundColor: 'var(--dark)'
                    }}
                >


                    <Card.Title
                        className="m-1 p-1"
                        >
                        I did the {credits}
                    </Card.Title>

                </Card.Body>
        </Card>
    )

}