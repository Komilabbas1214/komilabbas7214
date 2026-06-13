import axios from "axios";
import React, { useEffect, useState } from "react";

function Manage_products() {

  const [data, setData] = useState([]);
  useEffect(() => {
    fetch();
  }, []);
  const fetch = async () => {
    const res = await axios.get(`http://localhost:3000/products`);
    console.log(res.data);
    setData(res.data);
  }
  const deletHandel = async (id) => {
    const res = await axios.delete(`http://localhost:3000/products/${id}`);
    alert('product deleted successfully');
    fetch();
  }
   
  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Products</h2>

        <button className="btn btn-success">
          Add New Product
        </button>
      </div>

      <div className="card shadow">

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Price</th>
                  <th>category</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {
                  data.map((value, index, arr) => {
                    return (
                      <tr>
                        <td><img src={value.image} width="160px" alt="" /></td>
                        <td>{value.id}</td>
                        <td>{value.title}</td>
                        <td>{value.price}</td>
                        <td>{value.category_id}</td>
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


export default Manage_products;