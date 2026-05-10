import { motion } from "framer-motion"

function Hero(){

return(

<div style={{
padding:"80px 20px",
textAlign:"center"
}}>

<motion.h1
initial={{opacity:0,y:-40}}
animate={{opacity:1,y:0}}
transition={{duration:0.7}}
style={{
fontSize:"60px",
background:"linear-gradient(90deg,#00f7ff,#7a5cff)",
WebkitBackgroundClip:"text",
WebkitTextFillColor:"transparent"
}}
>

FluxFi

</motion.h1>

<motion.p
initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:0.4}}
style={{color:"#aaa"}}
>

Next-generation DeFi Vault for ETH Deposits

</motion.p>

</div>

)

}

export default Hero