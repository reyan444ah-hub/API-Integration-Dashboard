 
 import axios from "axios"

async function Fetch() {
    try {
        const res = await axios.get('https://dummyjson.com/users')
    const data = res.data
console.log(data);
        return data

    } catch (error) {
        console.log(error);
        
        if(error.response)
        {
            console.log(error.response.status);
            console.log(error.response.data);
        }
        
    }
     throw error
}
export default Fetch