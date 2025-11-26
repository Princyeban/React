import { Button } from "react-bootstrap";
import axios from "axios";

export default function AxiosMethods() {

    async function getData() {
        const response = await axios.get("https://fakestoreapi.com/products");
        console.log(response);
        
    }

    async function postData() {
        const newPtd = {
            title: "Apple iphone 14 Blue",
            price: 130000,
            description: "Apple iphone 14 Blue Color..",
            category: "Electonics",
            image:"https://media.tatacroma.com/Croma%20Assets/Communication/Mobile%20Accessories/Images/264132_0_ub3zcg.png"
        }
        const response = await axios.post("https://fakestoreapi.com/products", newPtd);
        console.log(response);
        
    }

    async function putData() {
        const editPtd = {
            title: "Apple iphone 14 Blue",
            price: 130000,
            description: "Apple iphone 14 Blue Color..",
            category: "Electonics",
            image:"https://media.tatacroma.com/Croma%20Assets/Communication/Mobile%20Accessories/Images/264132_0_ub3zcg.png"
        }
        const response = await axios.put("https://fakestoreapi.com/products/1", editPtd);
        console.log(response);
        
    }
    async function delData() {
        const response = await axios.delete("https://fakestoreapi.com/products/5");
        console.log(response);
    }

    async function getOneData() {
        const response = await axios.get("https://fakestoreapi.com/products/10");
        console.log(response);
        
    }

    return (
        <div>
            <h4>HTTP/Axios Methods(GET,POST,PUT,DEL)</h4>
            <Button className="bi bi-cloud-arrow-down" onClick={getData}>Get Data</Button>
            <Button className="bi bi-cloud-plus btn-success" onClick={postData}>Post Data</Button>
            <Button className="bi bi-pencil btn-info" onClick={putData}>Put Data</Button>
            <Button className="bi bi-trash btn-danger" onClick={delData}>Del Data</Button>
            <Button className="bi bi-cloud-arrow-down" onClick={getOneData}>Get one Data</Button>
        </div>
    )
}