import {NavLink} from "react-router-dom"

export default function Header() {
    return(
        <>
        <div className="nav">
            <div className="nav-items">
                <div>
                <NavLink to="/"
                className={({isActive})=>{
                    return isActive ? "active-link" : "normal-link"
                }}>Home</NavLink>
                
            </div>
            <div>
                <NavLink to="/services" 
                className= {({isActive})=>{
                    return isActive ? "active-link" : "normal-link"
                }}>Services</NavLink>
            </div>
            <div>
                {/* <NavLink to="dashboard" 
                className={({isActive})=>{
                    return isActive ? "active-link" : "normal-link"
                }}> Dashboard </NavLink> */}
            </div>
            </div>
        
        </div>
        </>
    )
    
}