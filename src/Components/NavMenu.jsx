
import { Link } from "react-router-dom"

export default function NavMenu(){
    return(
        <div style={{backgroundColor:"lightblue", height:"100%", width:200, color:"black", position:"absolute", left:0, top:0, display:"flex", alignItems:"center", flexDirection:"column", justifyContent:"center"}}>
            
            <Link to={"/"} style={{width:"80%"}}><div style={{marginTop:8, width:"100%", backgroundColor:"#F5F5F5", borderRadius:6, height:40, display:"flex", alignItems:"center", justifyContent:"center"}}>Home</div></Link >

            <Link to={"/contato"} style={{width:"80%"}}><div style={{marginTop:8, width:"100%", backgroundColor:"#F5F5F5", borderRadius:6, height:40, display:"flex", alignItems:"center", justifyContent:"center"}}>Contato</div></Link >

            <Link to={"/Kevin"} style={{width:"80%"}}><div style={{marginTop:8, width:"100%", backgroundColor:"#F5F5F5", borderRadius:6, height:40, display:"flex", alignItems:"center", justifyContent:"center"}}>Kevin</div></Link >
            

        </div>
    )
}