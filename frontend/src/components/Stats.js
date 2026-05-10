import { useEffect, useState } from "react"

function Stats(){

const [tvl,setTvl]=useState("0")
const apy="8.4"

useEffect(()=>{

// example static TVL (replace with contract later)
setTvl("124.5")

},[])

return(

<div style={{
display:"flex",
justifyContent:"center",
gap:"40px",
marginBottom:"40px"
}}>

<div className="card">

<h3>Total Value Locked</h3>

<h2>{tvl} ETH</h2>

</div>

<div className="card">

<h3>Vault APY</h3>

<h2>{apy}%</h2>

</div>

</div>

)

}

export default Stats