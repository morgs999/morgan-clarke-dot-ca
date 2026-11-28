import { useState, useEffect} from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

export default function MobileNavbar() {

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const update = () => {
        const hero = document.getElementById('hero');
        
        setVisible(!!hero && hero.getBoundingClientRect().bottom <= 0);
        };

        update(); 
        
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
        };
    }, []);
    
    const mobileStyles = {
        fontFamily: 'Bebas Neue',
        fontSize: '3.5vw',
        position: 'fixed',
        bottom: 0,
        top: 'auto',
        left: 0,
        right: 0,
        zIndex: 111,
        maxWidth: '100vw',
        backgroundColor: 'var(--dark)',
        '--bs-navbar-color': 'var(--white)',
        '--bs-navbar-brand-color': 'var(--white)',
        '--bs-navbar-hover-color': 'var(--slate)',
        '--bs-navbar-brand-hover-color': 'var(--slate)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.3s ease',
    }

    return (
        <>
        <Navbar className="" style={mobileStyles}>
            <Container className="justify-content-center">
                {/* <Navbar.Brand >MorganClarke.Ca</Navbar.Brand> */}
                <Nav className="">
                    <Nav.Link href="#podcasts">Podcasts</Nav.Link>
                    <Nav.Link href="#software">Software</Nav.Link>
                    <Nav.Link href="#orbstudios">Orb Studios</Nav.Link>
                    <Nav.Link href="#originalmusic">Original Music</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
        </>
    )
}