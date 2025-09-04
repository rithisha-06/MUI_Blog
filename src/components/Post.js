import { Button, Card, CardActions, CardContent, Typography } from '@mui/material'
import React from 'react'

const Post = () => {
  return (
    <>
    <Card sx={{
        backgroundImage : 'url(https://t3.ftcdn.net/jpg/02/55/92/44/360_F_255924443_xnmyQh2iHdQKfY5o16mkIVjzJu1t6QDt.jpg)',
        color:'White',
        backgroundPosition:'center',
        backgroundSize:'cover',
        padding:2
    }}>
        <CardContent>
            <Typography sx={{fontSize:'40',fontWeight:'bold'}}></Typography>
            <Typography variant='h6'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='primary' >Read more</Button>
        </CardActions>
    </Card>

    </>
  )
}

export default Post
