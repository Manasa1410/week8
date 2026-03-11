import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function User() {
  const { state } = useLocation();
  const { id } = useParams();
  const [user, setUser] = useState(state?.user || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user && id) {
      setLoading(true);
      fetch(`http://localhost:5000/user-api/users/${id}`)
        .then((r) => {
          if (r.ok) return r.json();
          throw new Error("Failed to load user");
        })
        .then((data) => setUser(data.payload))
        .catch((e) => setError(e))
        .finally(() => setLoading(false));
    }
  }, [id, user]);

  if (loading) return <p className="text-center text-lg font-semibold mt-10">Loading...</p>;

  if (error)
    return (
      <p className="text-center text-red-600 font-semibold mt-10">
        {error.message}
      </p>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          User Details
        </h2>

        <div className="space-y-3 text-gray-700">
          <p className="border-b pb-2">
            <span className="font-semibold">Name:</span> {user?.name}
          </p>

          <p className="border-b pb-2">
            <span className="font-semibold">Email:</span> {user?.email}
          </p>

          <p className="border-b pb-2">
            <span className="font-semibold">Date of Birth:</span>{" "}
            {user?.dateOfBirth
              ? new Date(user.dateOfBirth).toLocaleDateString()
              : ""}
          </p>

          <p>
            <span className="font-semibold">Mobile:</span>{" "}
            {user?.mobileNumber}
          </p>
        </div>
      </div>
    </div>
  );
}

export default User;