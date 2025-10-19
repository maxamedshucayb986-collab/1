import Cali from "./Cali"

function Saacid({Data}) {
    // console.log(Data)
    return( <>
    
       {
            Data.map ((Data) =>{
                return <Cali key={Data.id} Data={Data} />
            })
        }

    </>
       
    )
}


export default Saacid