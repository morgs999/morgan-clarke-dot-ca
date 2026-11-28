import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

export default function MobileNavbar({ threshold }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const limit = threshold ?? window.innerHeight; // default: one screen tall (hero height)
    const onScroll = () => setVisible(window.scrollY > limit);

    onScroll(); // set the correct state on load, e.g. after a refresh mid-page
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  const mobileStyles = {
    fontFamily: 'Bebas Neue',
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

    // fade in/out instead of popping
    opacity: visible ? 1 : 0,
    pointerEvents: visible ? 'auto' : 'none',
    transition: 'opacity 0.3s ease',
  };

  return (
    <Navbar style={mobileStyles}>
      <Container className="justify-content-center">
        <Nav>
          <Nav.Link href="#podcasts">Podcasts</Nav.Link>
          <Nav.Link href="#software">Software</Nav.Link>
          <Nav.Link href="#orbstudios">Orb Studios</Nav.Link>
          <Nav.Link href="#originalmusic">Original Music</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}