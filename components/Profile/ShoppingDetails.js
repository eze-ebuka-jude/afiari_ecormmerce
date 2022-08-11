import React from 'react';
import { Box, Divider, Typography, Button } from '@mui/material';
import styles from '../../styles/Profile.module.css';

function ShoppingDetails({ details, emptySelectedItem }) {
  console.log(details)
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
        alignItems: 'center'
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
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {/*  heading*/}
        SHOPPING HISTORY
      </Typography>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column'
        }}
      >
        {details &&
          details.length &&
          details.map((item) => (
            <Box
              key={item.id}
              variant="div"
              sx={{
                display: 'flex',
                padding: '23px',
                width: { xs: ' 100%', sm: '100%', md: '500px' },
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
                  justifyContent: 'flex-start',
                  height: '100%',
                }}
              >
                <Box
                  sx={{
                    height: { xs: '80px', sm: '100px', md: '120px' },
                    width: { xs: '80px', sm: '100px', md: '120px' },
                    background: 'grey',
                    borderRadius: '50%',
                    overflow: 'hidden'
                  }}
                >
                  <img src={item.product_images[0] ? item.product_images[0].image_url : "#"}
                    style={{
                      height: '100%',
                      width: '100%',
                    }}
                  />
                </Box>
              </Box>
              <Box
                sx={{
                  paddingLeft: '20px',
                }}
              >
                <div variant="h6">
                  <strong>{item.product_name}</strong>
                </div>
                <br />
                <div variant="h6">
                  <strong>{item.charged_unit_price}</strong>
                </div>
                <div variant="h6">
                  <strong>Quantity: {item.quantity}</strong>
                </div>
              </Box>
            </Box>
          ))}
      </Box>
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Button
          sx={{
            margin: 'unset !important',
            padding: '20px',
            color: 'white',
            width: '100px !important',
            fontSize: '14px !important',
            width: 'auto !important',
          }}
          className={styles.profile__shipping_btn__outline}
          onClick={emptySelectedItem}
        >
          LESS DETAILS
        </Button>
      </Box>
    </Box>
  );
}

export default ShoppingDetails;
