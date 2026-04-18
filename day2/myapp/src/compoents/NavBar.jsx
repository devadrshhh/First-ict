import { AppBar, Button, Toolbar} from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>

        <AppBar>
            <Toolbar>
                <h3>MyApp</h3> &nbsp;
                <Link to="/login">
                <Button variant='contained' color='success'>Login</Button>
                </Link> &nbsp;

                <Link to="/signup">
                <Button variant='contained' color='success'>SignUp</Button>
                </Link> &nbsp;

                <Link to="/state">
                <Button variant='contained' color='success'>StateBasics</Button>
                </Link> &nbsp;

                <Link to="/name">
                <Button variant='contained' color='success'>Name</Button>
                </Link>&nbsp;

                <Link to="/api">
                <Button variant='contained' color='success'>Api</Button>
                </Link>&nbsp;
            </Toolbar>
        </AppBar>
    </div>
  )
}

export default NavBar