import { useEffect, useState } from "react"
import Fetch from "../fetch"

export default function Dashboard() {
    const [data, setData] = useState()
console.log(data);

    // const call =
     useEffect(()=>{
        console.log('inside');
        
        Fetch().then((result)=>setData(result)).catch((error)=>{
            console.log("error");
            
        })
        console.log('ending');
        
    },[])
    console.log(data);
    
    // if(!data)
    // console.log("loading...");
    
    
    return(
        <>
        {data ? (<div className="dash">
            <div className="btn">
                <h3>User Dashboard</h3>
            <button> Add User</button>
            </div>
        
        <div className="info">
            <div className="total">
                <p>total users</p>
                <h2 className="user">30</h2>
            </div>
            <div className="active">
                <p>active users</p>
                <h2 className="user">23</h2>
                </div>
            <div className="inactive">
                <p>inactive users</p>
                <h2 className="user">7</h2>
            </div>
        </div>
        <div className="table">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>EMAIL</th> 
                        <th>CITY</th>
                       
                    </tr>
                </thead>
                <tbody>
                    {data.users.map(e => 
                    
                    
                        <tr key={e.id}>
                        <td>{e.id}</td>
                        <td>{e.firstName}</td>
                        <td>{e.email}</td>
                        <td>{e.address.city}</td>
                    </tr>
                        
                    )}
                    
                </tbody>
            </table>

        </div>

        </div>) : <div className="loading"> </div> } 
        </>
    )
    
}