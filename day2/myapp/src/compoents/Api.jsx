import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Grid, Card, CardActions, CardContent, CardMedia, Button, Typography } from '@mui/material';

const Api = () => {
    var [user, setuser] = useState([]);

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
            .then((res) => {
                setuser(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <br /><br /><br /><br />
            <Grid container spacing={2}>
                {user.map((val) => {
                    return (
                        <Grid item xs={12} sm={6} md={4} key={val.id}>
                            <Card sx={{ maxWidth: 345, height: '100%' }}>
                                <CardMedia
                                    component="img"
                                    alt={val.title}
                                    height="180"
                                    image={val.image}
                                    sx={{ objectFit: "contain", padding: "10px" }}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h6" component="div" noWrap>
                                        {val.title}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        {val.description.slice(0, 100)}...
                                    </Typography>
                                </CardContent>
                                <CardActions>
                                    <Button size="small">Share</Button>
                                    <Button size="small">Learn More</Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    );
                })}
            </Grid>
        </div>
    );
}

export default Api;