import React from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const Basic_button = () => {
  return (
    <div>
       <Stack spacing={2} direction="row">
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    </Stack>
    </div>
  )
}

export default Basic_button;
