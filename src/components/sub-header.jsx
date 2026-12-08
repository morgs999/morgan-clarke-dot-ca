export default function SubHeader({title, subtitle}) {

    return(
        <>
        <div className="sub-header shadow-lg p-3" style={{width: '90vw'}}>

        <h2 
            style={{
                marginBottom: '-0.5rem',
            }}
        >
            {title}
        </h2>

        <hr/>

        <h3 
            style={{
                marginTop: '-0.5rem',
                fontSize: '3.5vw'
            }}
        >
            {subtitle}
        </h3>
        
        </div>
        </>
    )
}