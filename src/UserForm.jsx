import { Button,Card,CardBody,CardFooter,CardHeader,Container,Form,FormControl } from "react-bootstrap";

function UserForm(){
    return(
        <>
        <Container>
            <Card>
                <CardHeader>
                    <h1> Enter User Details</h1>
                </CardHeader>
                <Form>
                    <CardBody>
                        <FormControl placeholder="Enter your name" name="userName" type="text" className="mb-1" />
                        <FormControl placeholder="Enter your Age" name="userAge" type="Number" className="mb-1" />
                        <FormControl placeholder="Enter your Place" name="userPlace" type="text" className="mb-1" />
                    </CardBody>
                    <CardFooter>
                        <Button variant="success">Add user</Button>
                    </CardFooter>
                </Form>
                </Card>
                </Container></>
    );
}

export default UserForm;