import { Box, Divider, Typography, Button } from '@mui/material';
import Image from 'next/image';
import React, { useState, Fragment } from 'react';
import { ButtonSmall } from '../../src/shared-components/Button';
import styles from '../../styles/Profile.module.css';
import leftArrow from '../../public/leftArrow.svg';
import rightArrow from '../../public/rightArrow.svg';
import { useSelector } from 'react-redux';
import { withStyles } from "@material-ui/core/styles";
import ShoppingDetails from './ShoppingDetails';

const RedTextTypography = withStyles({
  root: {
    color: "red"
  }
})(Typography);

const BlackTextTypography = withStyles({
  root: {
    color: "black"
  }
})(Typography);

const GreenTextTypography = withStyles({
  root: {
    color: "green"
  }
})(Typography);

const YellowTextTypography = withStyles({
  root: {
    color: "yellow"
  }
})(Typography);

const BlueTextTypography = withStyles({
  root: {
    color: "blue"
  }
})(Typography);

function ShoppingHistory() {
  const { loading, shoppingHistory, user_address } = useSelector(
    (state) => state.history
  );
  const [selectedItems, setSelectedItems] = useState(null);

  console.log(shoppingHistory);
  const emptySelectedItem = () => {
    setSelectedItems(null)
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        padding: '10px',
        justifyContent: 'center',
        paddingTop: '25px',
      }}
      className={styles.profile__shipping__history__wrapper}
    >
      {/* card wrapper */}
      
      {!selectedItems ? (
        <><Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              height: '650px',
              overflowX: 'hidden',
              marginTop: '30px',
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
            {!selectedItems && shoppingHistory.length !== 0 ? (
              shoppingHistory.map((item) => (
                <Box
                  key={item.id}
                  variant="div"
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '10px',
                    width: { xs: ' 236px', sm: '550px', md: '594px' },
                    background: ' #FFFFFF',
                    // boxShadow: ' 0px 1.48428px 1.85534px rgba(0, 0, 0, 0.15)',
                    boxShadow: '2px 2px 5px #aaaaaa',
                    borderRadius: ' 12.27672px',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '25px',
                  }}
                >
                  {/* <Box></Box> */}
                  <Box>
                    <Box
                      sx={{
                        display: 'flex',
                        marginBottom: '20px',
                      }}
                    >
                      <Box
                        component="div"
                        sx={{
                          display: { xs: 'none', sm: 'block' },
                          width: '150px',
                          height: '100px',
                          background: 'grey',
                        }}
                      >
                        <img
                          src={item?.order_items?.[0].product_images?.[0]
                            ?.image_url}
                          alt="item"
                          width="100%"
                          height="100%"
                          style={{
                            marginRight: '8px',
                          }} />
                      </Box>
                      <Box
                        component="div"
                        sx={{
                          width: { xs: '100%' },
                          display: 'flex',
                          justifyContent: 'center',
                        }}
                      >
                        <table style={{ borderCollapse: 'collapse' }}>
                          <tbody>
                            <tr>
                              <td
                                style={{
                                  borderRight: '1px solid grey',
                                  paddingRight: '10px',
                                  fontWeight: 'bold',
                                  color: 'black'
                                }}
                              >
                                Total Purchase
                              </td>
                              <td
                                style={{
                                  paddingLeft: '10px',
                                  fontWeight: 'bold',
                                  color: 'black'
                                }}
                              >
                                {item.currency + item.total_cost}
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  borderRight: '1px solid grey',
                                  paddingRight: '10px',
                                }}
                              >
                                Order Number
                              </td>
                              <td
                                style={{
                                  paddingLeft: '10px',
                                }}
                              >
                                {item?.order_number}
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  borderRight: '1px solid grey',
                                  paddingRight: '10px',
                                }}
                              >
                                Order Date
                              </td>
                              <td
                                style={{
                                  paddingLeft: '10px',
                                }}
                              >
                                {(shoppingHistory?.[0]?.date_ordered).substr(
                                  0,
                                  10
                                )}
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  borderRight: '1px solid grey',
                                  paddingRight: '10px',
                                }}
                              >
                                Order Status
                              </td>
                              <td
                                style={{
                                  paddingLeft: '10px',
                                }}
                              >
                                {item?.order_status === "Cancelled" ? (
                                  <RedTextTypography>Cancelled</RedTextTypography>) : 
                                  item?.order_status === "Delivered" ? (
                                  <GreenTextTypography>Delivered</GreenTextTypography>
                                  ) : item?.order_status === "New" ? (
                                    <BlueTextTypography>New</BlueTextTypography>
                                  ) : (<BlackTextTypography>{item?.order_status}</BlackTextTypography>)}
                                {/* {item?.order_status} */}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Box
                        component="div"
                        sx={{
                          display: { xs: 'block', sm: 'none' },
                          width: '50px',
                          height: '50px',
                          background: 'grey',
                          marginRight: '10px',
                        }}
                      >
                        <img
                          src={item?.order_items?.[0].product_images?.[0]
                            ?.image_url}
                          alt="item"
                          width="100%"
                          height="100%" />
                      </Box>
                      <Button
                        sx={{
                          margin: 'unset !important',
                          padding: '20px',
                          color: 'white',
                          fontSize: '12px !important',
                          width: 'auto !important',
                        }}
                        className={styles.profile__shipping_btn}
                        onClick={() => setSelectedItems([...item.order_items])}
                      >
                        MORE DETAILS
                      </Button>
                    </Box>
                  </Box>
                </Box>
              ))
            ) : (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  // border: '1px solid red',
                }}
              >
                <h4>Your Shopping history is empty</h4>
              </Box>
            )}
          </Box>
        </Box><Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            width: { md: '70%', xs: '90%' },
            height: ' 50px',
            background: ' #F7F3EF',
            marginTop: '2rem',
            marginBottom: '2rem',
          }}
        >
            <Box
              component="button"
              sx={{
                cursor: 'pointer',
                border: 'none',
                background: 'none',
              }}
            >
              <Image src={leftArrow} alt="product" width={10} height={10} />
              <Image src={leftArrow} alt="product" width={10} height={10} />
            </Box>
            <Box
              component="button"
              sx={{
                cursor: 'pointer',
                border: 'none',
                background: 'none',
              }}
            >
              <Image src={leftArrow} alt="product" width={10} height={10} />
            </Box>

            <Typography
              variant="p"
              sx={{
                backgroundColor: '#fff',
                fontSize: '10px',
              }}
            >
              {/* {`Product ${
      pageNumber === 1 ? '1' : pageNumber * page_size - page_size + 1
    } to ${
      pageNumber === 1
        ? page_size
        : number_of_pages === pageNumber
        ? total_count
        : pageNumber * page_size
    } `} */}
              {/* Products 1 to 7 of {total_count} */}
            </Typography>

            <select
              placeholder="page 1"
              style={{
                width: '80px',
                height: '15px',
                border: 'none',
                outline: 'none',
              }}
            >
              {/* {Array(number_of_pages)
      .fill()
      .map((num, i) => (
        <option key={i} value={i + 1}>
          {i + 1}
        </option>
      ))} */}
            </select>

            <Box
              component="button"
              sx={{
                cursor: 'pointer',
                border: 'none',
                background: 'none',
              }}
            >
              <Image src={rightArrow} alt="product" width={10} height={10} />
            </Box>
            <Box
              component="button"
              sx={{
                cursor: 'pointer',
                border: 'none',
                background: 'none',
              }}
            >
              <Image src={rightArrow} alt="product" width={10} height={10} />
              <Image src={rightArrow} alt="product" width={10} height={10} />
            </Box>
          </Box></>
        ) : (
          <ShoppingDetails
            details={selectedItems}
            emptySelectedItem={emptySelectedItem}
          />
        )}
      
    </Box>
  );
}

export default ShoppingHistory;
