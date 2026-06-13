
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {link,useNavigate} from 'react-router-dom'


function Shop() {
const redirect = useNavigate(); // we can redirect any routes

  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  // auto call when component load/birth
  useEffect(() => {
    fetch_cate();
    fetch_product();
  }, []);

  const fetch_cate = async () => {
    const res = await axios.get(`http://localhost:3000/categories`);
    console.log(res.data);
    setData(res.data);
  }

  const fetch_product = async () => {
    const res = await axios.get(`http://localhost:3000/products`);
    console.log(res.data);
    setData1(res.data);
  }

  const fetch_bycate = async (category_id) => {
    const res = await axios.get(`http://localhost:3000/products?category_id=${category_id}`);
    console.log(res.data);
    setData1(res.data);
  }


  return (
    <div className="container py-5">

      <h1 className="text-center mb-4">
        Shop Products
      </h1>

      <div className="row">

        {[1,2,3,4,5,6].map((item)=>(
          <div
          
          className="col-md-4 mb-4" key={item}>
            <div className="card">

              <img
                src="https://via.placeholder.com/300"
                className="card-img-top"
                alt=""
              />

              <div className="card-body">
                <h5>Product {item}</h5>
                <p>₹{item*1000}</p>

                <button className="btn btn-primary">
                  Add To Cart
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Shop;
