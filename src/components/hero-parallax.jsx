export default function HeroParallax() {

    const heroParallax = {
        position: 'relative',
        height: '100vh',
        height: '100svh',
        clipPath: 'inset(0)',
    }

    const heroParallaxBg = {
        position: 'fixed',
        inset: '0',
        zIndex: '0',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundImage: 'url(/hero.jpg)',
    }

    const heroParallaxContent = {
        position: 'relative',
        zIndex: '0',
        bottom: '0',
        height: '100%',
        display: 'flex',
        alignItems: 'end',
        justifyContent: 'center',
        color: 'var(--slate)',
        fontSize: '5em',
    }
    
    return(
        <header id="hero" style={heroParallax}>
            <div style={heroParallaxBg}/>
            <div style={heroParallaxContent}>↓</div>
        </header>
    )
}