import {useState} from 'react'
import {UserContext} from './UserContext'

function UserContextProvider({children}) {

    const [user,setUser]=useState({name:"ravi",age:20,email:"ravi@gmail.com"})

    //function to modify
    const changeUser = () => {
    setUser(prevUser => ({
      ...prevUser,
      age: 18
    }))
  }





  return (
    <UserContext.Provider value={{user,changeUser}}>
        {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider