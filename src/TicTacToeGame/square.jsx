const Square=(props)=> {
    return (
        <div
        onClick={props.handleClick}
        style={{
            display:'flex',
            justifyContent:'center',
            alignItems:'center',
            border:'5px black solid',
            height: '100px',
            width : '100px',
        }}
        
        >
            <h5 style={{fontSize:'50px', fontWeight:'700'}}>{props.value}</h5>
        </div>
    )
}


export default Square