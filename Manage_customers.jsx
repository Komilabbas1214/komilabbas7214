import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Manage_customers() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch();
  }, []);
  // //npm i axios
  const fetch = async () => {
    const res = await axios.get(`http://localhost:3000/customers`);
    console.log(res.data);
    setData(res.data);
  }
  const deletHandel = async (id) => {
    const res = await axios.delete(`http://localhost:3000/customers/${id}`);
    alert('customer deleted successfully');
    fetch();
  }
  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Customers</h2>
      </div>

      <div className="card shadow border-0">

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Image</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {
                  data.map((value, index, arr) => {
                    return (
                      <tr>
                        <td scope="row">{value.id}</td>
                        <td>{value.name}</td>
                        <td>{value.email}</td>
                        <td>{value.mobile}</td>
                        <td><img src={value.image} width="150px" alt="" /></td>
                        <td>
                          <button className='btn btn-primary me-1'>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deletHandel(value.id)}>
                      Delete
                    </button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
          </div>


        </div>
      </div>
    </div>

  )
}


export default Manage_customers;