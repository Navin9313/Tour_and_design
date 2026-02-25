// import { configureStore } from '@reduxjs/toolkit';
// import CounterSlice  from './counter';

// const Store = configureStore({
//     reducer:{
//         counter:CounterSlice,
//     },
// });

// export default Store;

import { configureStore } from '@reduxjs/toolkit';
import Addcounter from './addcounter';

const Store = configureStore({
    reducer:{
        addcart:Addcounter,
    },
});

export default Store; 
