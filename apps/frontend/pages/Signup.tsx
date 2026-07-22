import { Button } from "@/components/ui/button"
import {Card} from "@/components/ui/card"
import {Input} from "@/components/ui/input"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router"
import { BACKEND_URL } from "@/config"
export function Signup() {

    const[username,SetUsername]=useState("");
    const[password,setPassword]=useState("");
const navigate= useNavigate();

   async function Signup(){
    try{
await  axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password
        });
        navigate("/signin")
    }
    catch(e){
        alert("Error while signing up")

    }
      
    }

    return <div className="min-h-screen min-w-screen flex">
        <div className="flex-1 min-h-screen bg-black">
    
    </div>
    <div className="flex-1 screen">
        <div className="h-full flex items-center justify-center">
   <Card className="p-8">
          <Input placeholder="Username"  onChange={(e)=> SetUsername(e.target.value)}></Input>
          <Input placeholder="Password" onChange={(e)=> setPassword(e.target.value)}></Input>
        <Button onClick={Signup} variant={"outline"}>
          Signup
          </Button>
    </Card>
   </div>
    </div>
    </div>

}