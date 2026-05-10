import React, { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);

  // Fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:3000/shop/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, []);

  if (!user) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <div className="text-center">
          <img
            src="https://via.placeholder.com/100"
            alt="profile"
            className="rounded-circle mb-3"
          />
          <h3>{user.fullname}</h3>
          <p className="text-muted">{user.email}</p>
        </div>

        <hr />

        <div className="row">
          <div className="col-md-6">
            <h5>Contact</h5>
            <p>{user.contact}</p>
          </div>

          <div className="col-md-6">
            <h5>Orders</h5>
            <p>{user.orders?.length || 0} Orders</p>
          </div>
        </div>

        <button
          className="btn btn-danger mt-3"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;