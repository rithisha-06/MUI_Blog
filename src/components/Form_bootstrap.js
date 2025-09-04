import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Form,Button } from 'react-bootstrap';


const Formbootstrap = () => {
  return (
    <Container className='mt-4'  style={{}}>
        <h2>Contact Form</h2>
        <Form>
            <Form.Group className='mb-3'>
                <Form.Label>Name</Form.Label>
                <Form.Control type='text' placeholder='Enter your Name'></Form.Control>
            </Form.Group>

            <Form.Group className='mb-3'>
                <Form.Label>Phone</Form.Label>
                <Form.Control type='number' placeholder='Enter your Phone'></Form.Control>
            </Form.Group>

            <Form.Group className='mb-3'>
                <Form.Label>Email</Form.Label>
                <Form.Control type='email' placeholder='Enter your Email'></Form.Control>
            </Form.Group>
            <Button type='Submit'>Send</Button>
        </Form>
    </Container>
  )
}

export default Formbootstrap
