import {configureStore} from '@reduxjs/toolkit'
import { userReducer } from './userSlice'
import { searcherReducer } from './searcherSlice'



const store = configureStore(
{
    reducer:
    {
        userReducer: userReducer,
        searcherReducer: searcherReducer,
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