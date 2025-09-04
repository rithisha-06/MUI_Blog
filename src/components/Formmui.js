import { Box, TextField, Typography,Button , Container} from '@mui/material'
import React from 'react'


const Formmui = () => {
  return (
      <Container maxWidth="sm" sx={{mt:4}}>
        <Typography>
            Contact Form
        </Typography>
        <Box sx={{display:'flex', flexDirection:'column',gap:'2'}}>
            <TextField label='Name' variant='outlined'/>
            <TextField label='Email' variant='outlined'/>
            <TextField label='Message' multiline rows={4}  variant='outlined'/>

            <Button variant='contained' color='primary'>Send</Button>
        </Box>
      </Container>
  )
}

export default Formmui
