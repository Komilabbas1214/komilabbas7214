import React, { useEffect, useState } from 'react';
import axios from 'axios';


function Manage_categories() {

  const [data, setData] = useState([]);
  useEffect(() => {
    fetch();
  });
    const fetch=async()=>{
      const res=await axios.get(`http://localhost:3000/categories`);
      console.log(res.data);
      setData(res.data);
    }
    const deletHandel=async(id)=>{
      const res=await axios.delete(`http://localhost:3000/categories/${id}`);
      alert('category deleted successfully');
      fetch();
    }


  return (
    <div className="container py-5">

      <h2 className="mb-4">
        Manage Categories
      </h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Category Name</th>
                <th>Image</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {data.map((value,index,arr) => (
                <tr>
                  

                  <td>{value.id}</td>

                  <td>{value.name}</td>

                  <td><img src={value.image} width="150px" alt=""/></td>

                  <td>

                    <button className="btn btn-warning btn-sm me-2">
                      Edit
                    </button>

                    <button className="btn btn-danger btn-sm" onClick={() => deletHandel(value.id)}>
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Manage_categories;