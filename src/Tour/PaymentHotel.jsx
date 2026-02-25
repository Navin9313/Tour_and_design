import React from 'react';
import { useSearchParams } from 'react-router-dom';

const PaymentHotel = () => {

    const [params] = useSearchParams();

    const loadRazorpay = () => {
        const options = {
          key: 'rzp_test_1234567890abcdef', // e.g., 'rzp_test_xxxxxxx'
          amount: params.get("price"), // amount in paise = INR 500
          currency: 'INR',
          name: 'My Shop',
          description: 'Test Transaction',
          image: 'https://your-logo-url.com/logo.png',
          handler: function (response) {
            alert('Payment successful! ID: ' + response.razorpay_payment_id);
          },
          prefill: {
            name: 'Navin Patel',
            email: 'navinnpatell12@gmail.com',
            contact: '9999999999',
          },
          notes: {
            address: 'Razorpay Corporate Office',
          },
          theme: {
            color: '#F37254',
          },
        };
    
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
    };

    return(
        <div className='p-3'>
            <button onClick={loadRazorpay} className='btn btn-primary'>Pay {params.get("price")}</button>
        </div>
    )
}

export default PaymentHotel;