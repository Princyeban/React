import axios from "axios";
import { useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Table,
  Button,
  FormControl,
} from "react-bootstrap";

export default function Dummy() {
  const [users, setUsers] = useState([]);
  const [value, setValue] = useState("");
  async function handleAPICall() {
    const response = await axios.get("https://dummyjson.com/users");
    setUsers(response.data.users); //^ table display cheyyan vendi..
  }

  async function handleGetByHairColor() {
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter(
      (user) => user.hair.color === value  //*
    );
    if (filteredData.length > 0) {
      setUsers(filteredData);
    } else {
      setUsers([]);
      alert("No users found!!");
      setValue("");
    }
  }

  async function handleGetById() {
    const response = await axios.get("https://dummyjson.com/users");
    setUsers(response.data.users.filter((user) => user.id === Number(value)));
  }
  async function handleGetByName(){
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter((user) => user.firstName === value);
    
    if (filteredData.length > 0) {
      setUsers(filteredData);
    } else {
      setUsers([]);
      alert("No users found!!");
      setValue("");
    }
  }
  async function handleGetByGender() {
    const response = await axios.get("https://dummyjson.com/users");
    setUsers(response.data.users.filter((user) => user.gender === value));
  }

  async function handleByCountry() {
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter((user) => user.address.country === value);
     if (filteredData.length > 0) {
      setUsers(filteredData);
    } else {
      setUsers([]);
      alert("No users found!!");
      setValue("");
    }
  }
  return (
    <div>
      <button onClick={handleAPICall}>Call API</button>
      <Card>
        <CardHeader>
          <h1>View Users Here</h1>
        </CardHeader>
        <CardBody>
          <div className="d-flex align-items-center btn-group mb-3 ">
            <FormControl
              type="text"
              className="btn btn-light w-25"
              placeholder="Enter your required details.."
              onChange={(event) => setValue(event.target.value)}
              value={value}
            />
            <Button className="bi bi-cloud-arrow-down" onClick={handleGetById}>
              GetBy ID</Button>
            <Button className="bi-cloud-arrow-down btn-secondary" onClick={handleGetByName}>
              GetBy Name
            </Button>
            <Button className="bi-cloud-arrow-down btn-info" onClick={handleGetByGender}>
              GetBy Gender
            </Button>
            <Button
              className="bi-cloud-arrow-down btn-warning"
              onClick={handleGetByHairColor}
            >GetBy Haircolor
            </Button>
            <Button className="bi-cloud-arrow-down btn-success" onClick={handleByCountry}>
              GetBy Country
            </Button>
          </div>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Id</th>
                <th>FullName</th>
                <th>BirthDate</th>
                <th>image</th>
                <th>Haircolor</th>
                <th>AddressCoordinatesLat</th>
                <th>CompanyAddressCoordinatesLng</th>
              </tr>
            </thead>
            <tbody>
              {users.map((us, id) => {
                return (
                  <tr key={id}>
                    {/* <td>{id + 1}</td> */}
                    <td>{us.id}</td>
                    <td>
                      {us.firstName} {us.lastName}
                    </td>
                    <td>{us.birthDate}</td>
                    <td>
                      <img src={us.image} alt="" style={{ width: "100px" }} />
                    </td>
                    <td>{us.hair.color}</td>
                    <td>{us.address.coordinates.lat}</td>
                    <td>{us.company.address.coordinates.lng}</td>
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
