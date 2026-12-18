import { Card } from 'react-bootstrap';

export default function Song({file, title, genre, link}) {
    const songStyles = {
        width: '100%',
        borderRadius: '0',
        backgroundColor: 'var(--white)',
        filter: 'invert(1) hue-rotate(180deg)'
    }

    return(
        <>
            <Card 
                className="rounded-0 border-0 shadow-lg" 
                style={{
                    color: 'white',
                    backgroundColor: 'var(--dark)'
                }}>

                <Card.Body 
                    className=""
                    style={{
                        borderTop: '5px solid var(--white)',
                        borderLeft: '5px solid var(--white)',
                        margin: '20px',
                        
                    }}>
                    <Card.Title style={{letterSpacing: '7.5px'}}>
                        <h2>{title}</h2>
                    </Card.Title>
                    <Card.Title style={{letterSpacing: '4.5px'}}>
                        <h4>{genre}</h4>
                    </Card.Title>

                    <audio src={file} style={songStyles} controls controlsList="nodownload" preload="metadata" loading="lazy"/>

                    {link && (
                        <Card.Link>
                            {link}
                        </Card.Link>
                    )}

                </Card.Body>

            </Card>

        </>
    )
}