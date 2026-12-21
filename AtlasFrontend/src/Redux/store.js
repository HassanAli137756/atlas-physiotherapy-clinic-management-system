import {configureStore} from '@reduxjs/toolkit'
import { userReducer } from './userSlice'
import { searcherReducer } from './searcherSlice'
import { packageSearcherReducer } from './packageSearcherSlice'
import { paymentSearcherReducer } from './paymentSearcherSlice'



const store = configureStore(
{
    reducer:
    {
        userReducer: userReducer,
        searcherReducer: searcherReducer,
        packageSearcherReducer: packageSearcherReducer,
        paymentSearcherReducer: paymentSearcherReducer,
    }
}
)


export {store}



/* 

    if(searchingFields?.starting)
    {
      setStartingDate(searchingFields?.starting)
    }


    if(searchingFields?.ending)
    {
      setStartingDate(searchingFields?.ending)
    }
 */