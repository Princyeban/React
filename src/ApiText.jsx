export default function ApiText() {

    function handleAPIcall() {
        fetch("https://fakestoreapi.com/products")
    }
    return (
        <div>
            <p>API - Application Programming Interface</p>
            <button onClick={handleAPIcall}>Call API</button>
        </div>
    )
}