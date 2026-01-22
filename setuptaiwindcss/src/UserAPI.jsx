import { useEffect, useState } from "react";

function GetUserData(){

    const[userData,setUserData] = useState([]); 

    useEffect(()=>{
        GetDummyData();
    },[])

    const GetDummyData =async () =>{
        const url = "https://dummyjson.com/users";
        let response = await fetch(url);
        response = await response.json();
        setUserData(response.users);
    }
    return(
        <div>
            <h1>Get User Data From Dummy API</h1>
            {
                userData && userData.map((user,index)=>(
                    <div>
                        <li>{user.firstName}</li>
                        <li>{user.lastName}</li>
                        <li>{user.age}</li>
                    </div>
                ))
            }
        </div>
    )
}

export default GetUserData;