import axios from "axios";
import { useState } from "react";
import { Card, CardHeader, CardBody, Table } from "react-bootstrap";

export default function Test4() {
  const [products, setProducts] = useState([]);

  async function handleAPIcall() {
    // fetch("https://fakestoreapi.com/products")
    //     .then((response) => response.json())
    //     .then((data) => setProducts(data));

    const response = await axios.get("https://fakestoreapi.com/products");
    console.log(response.data);
    setProducts(response.data);
  }

  return (
    <div>
      <p>API- Application Programming Interface</p>
      <button onClick={handleAPIcall}>Call API</button>
      <Card>
        <CardHeader>
          <h1>View Products Here</h1>
        </CardHeader>
        <CardBody>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Description</th>
                <th>Catogery</th>
                <th>Rate</th>
                <th>Count</th>
              </tr>
            </thead>
            <tbody>
              {products.map((ptd, id) => {
                // ivide id enn parayunath ororo productsinteyum index store cheytha allekil represent cheyuna variable ann..
                return (
                  <tr key={id}>
                    <td>{id + 1}</td>
                    <td>
                      <img src={ptd.image} alt="" style={{ width: "100px" }} />
                    </td>
                    <td>{ptd.title}</td>
                    <td>{ptd.price}</td>
                    <td>{ptd.description}</td>
                    <td>{ptd.category}</td>
                    <td>{ptd.rating.rate}</td>
                    <td>{ptd.rating.count}</td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </div>
  );
}
