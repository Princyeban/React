import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Container,
  Form,
  FormControl,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );
  const [user, setUser] = useState({
    userName: "",
    userAge: "",
    userPlace: "",
  });
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setUsers([...users, user]);
    localStorage.setItem("users", JSON.stringify([...users, user]));
    setUser({
      userName: "",
      userAge: "",
      userPlace: "",
    });
  }

  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-items-center justify-content-between">
            <h1> Enter User Details</h1>
            <button
              className="bi bi-table btn btn-info"
              onClick={() => navigate("/v")}
            >
              <sup>{users.length}</sup>
            </button>
          </CardHeader>
          <Form onSubmit={(event) => handleSubmit(event)}>
            <CardBody>
              <FormControl
                placeholder="Enter your name"
                name="userName"
                type="text"
                value={user.userName}
                className="mb-1"
                onChange={(event) =>
                  setUser({ ...user, [event.target.name]: event.target.value })
                }
              />

              <FormControl
                placeholder="Enter your Age"
                name="userAge"
                type="Number"
                value={user.userAge}
                className="mb-1"
                onChange={(event) =>
                  setUser({
                    ...user,
                    [event.target.name]: Number(event.target.value),
                  })
                }
              />

              <FormControl
                placeholder="Enter your Place"
                name="userPlace"
                type="text"
                value={user.userPlace}
                className="mb-1"
                onChange={(event) =>
                  setUser({ ...user, [event.target.name]: event.target.value })
                }
              />
            </CardBody>
            <CardFooter>
              <Button variant="success" type="submit">
                Add user
              </Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}

export default Users;
