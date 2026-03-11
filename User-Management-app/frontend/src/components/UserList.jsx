import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UsersList() {
  let [users, setUsers] = useState([]);
  let navigate=useNavigate()

  useEffect(() => {
    async function getUsers() {
      try {
        let res = await fetch("http://localhost:5000/user-api/users", {
          method: "GET",
        });

        if (res.status === 200) {
          //extract json data
          let resObj = await res.json();
          //update the state
          setUsers(resObj.payload);
        } else {
        }
      } catch (err) {
        console.log("Fetch error:", err);
        //set error
      }
    }

    getUsers();
  }, []);


  //go to user (navigate with id param so refresh still works)
  const gotoUser = (userObj) => {
    navigate(`/user/${userObj._id}`);
  } 

  return (
   <div>
  <h1 className="text-5xl text-gray-600 mb-10">List of Users</h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
    {users?.map((userObj) => (
      <div
        key={userObj._id}
        className="p-6 shadow-2xl rounded-lg cursor-pointer bg-white wrap-break-words"
        onClick={() => gotoUser(userObj)}
      >
        <p className="text-2xl font-semibold">{userObj.name}</p>
        <p className="text-gray-600">{userObj.email}</p>
      </div>
    ))}
  </div>
</div>
  );
}

export default UsersList;