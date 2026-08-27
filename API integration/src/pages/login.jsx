import {useNavigate} from "react-router-dom"

export default function Login() {
    const navigate = useNavigate()
    function handle(e) {
        e.preventDefault()
    navigate("/dashboard")
    }
    return(
        <>
        <div className="login">
            
               <div>
                <h2>Login</h2>
                 <label htmlFor="username">USERNAME</label><br />
                <input type="text" id="username" />
               </div>

                <div>
                    <label htmlFor="password">PASSWORD</label><br />
                <input type="password" id="password" />
                </div>
                <br />

                <button onClick={handle}>Login</button>


           
        </div>
        </>
    )
    
}