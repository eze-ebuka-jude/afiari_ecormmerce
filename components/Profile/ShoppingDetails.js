import React from 'react';
import { Box, Divider, Typography } from '@mui/material';

function ShoppingDetails({ details }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '650px',
        overflowX: 'hidden',
        marginTop: '30px',
        width: { xs: ' 100%', sm: '700px', md: '700px' },
        // border: '1px solid red',
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontStyle: 'normal',
          fontSize: { xs: '16px', md: '25px' },
          lineHeight: { xs: '22px', md: '42px' },
          //   textAlign: 'center',
          letterSpacing: ' 0.04em',
          color: ' #000000',
          marginBottom: '16px',
        }}
      >
        {/*  heading*/}
        SHOPPING HISTORY
      </Typography>
      <Box
        variant="div"
        sx={{
          display: 'flex',
          padding: '23px',
          margin: '20px',
          width: { xs: ' 100%', sm: '100%', md: '594px' },
          height: { xs: ' 123.19px', sm: '250px', md: '250px' },
          background: ' #FFFFFF',
          // boxShadow: ' 0px 1.48428px 1.85534px rgba(0, 0, 0, 0.15)',
          boxShadow: '2px 2px 5px #aaaaaa',
          borderRadius: ' 12.27672px',
          alignItems: 'center',
          marginBottom: '25px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
          }}
        >
          <Box
            sx={{
              height: { xs: '120px', sm: '120px', md: '120px' },
              width: { xs: '120px', sm: '120px', md: '120px' },
              background: 'grey',
              borderRadius: '50%',
              marginLeft: '20px',
            }}
          >
            <img />
          </Box>
        </Box>
        <Box
          sx={{
            paddingLeft: '20px',
          }}
        >
          <Typography variant="h6">sdsdsdsd</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default ShoppingDetails;
