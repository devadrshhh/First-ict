import React, { useState, useEffect } from 'react';
import { Button } from '@mui/material';

const Name = () => {
  const [a, seta] = useState('');

  const inpt1=()=>{
    seta("React")
  }

  const inpt2=()=>{
    seta("Angular")
  }

  const inpt3=()=>{
    seta("Python")
  }
useEffect(() => {
  inpt2()

}, [])

  



  return (
    <div>
      <br /><br /><br /><br />
      <h2>Welcome {a}</h2>
      <br /><br /><br /><br />

      <Button variant="contained" color="error" onClick={inpt1}>
        React
      </Button> &nbsp; &nbsp;

      <Button variant="contained" color="secondary" onClick={inpt2}>
        Angular
      </Button> &nbsp; &nbsp;

      <Button variant="contained" color="success" onClick={inpt3}>
        Python
      </Button> &nbsp; &nbsp;
    </div>
  );
};

export default Name;
