/* eslint-disable */
import axios from 'axios';
const stripe = Stripe(
  pk_test_51SIFvtRfQKK9pjqY547CPB03einZj0bgiXWo9iMYVttTBrwJCHkpGoZgupCNBDQlRbsVTKw5RZAyzrzBZVOWNX9r00iaRwrwvf,
);

export const bookTour = async (tourId) => {
  // 1) Get checkout session from API
  const session = await axios(
    `http://127.0.0.1:8000/api/v1/bookings/checkout-session/${tourId}`,
  );
  console.log(session);

  // 2) Create checkout form + charge credit card
};
