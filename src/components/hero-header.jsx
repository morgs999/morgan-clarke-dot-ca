export default function HeroHeader ({title, color}) {

    return(
        <h1 
            className="hero-header" 
            style={{color: `${color}`}}
        >
        {title}
        </h1>
    )
}