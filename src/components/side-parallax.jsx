import Image from 'react-bootstrap/Image';

export default function SideParallax({img, side, delay}){
    const styles = {
        display: 'block',
        position: 'relative',
        width: 'min(100%, 850px)',
        marginBottom: '10svh',
        objectFit: 'contain',
        animation: `${side} linear both`,
        animationTimeline: 'view(block)',
        animationRange: `entry ${delay}% exit 100%,`
    }
    
    return(
        <>
        <Image 
            src={img}
            className=""
            style={styles}
            thumbnail
        />
        </>
    )
}