import {configureStore} from '@reduxjs/toolkit'
import { userReducer } from './userSlice'
import { searcherReducer } from './searcherSlice'
import { packageSearcherReducer } from './packageSearcherSlice'



const store = configureStore(
{
    reducer:
    {
        userReducer: userReducer,
        searcherReducer: searcherReducer,
        packageSearcherReducer: packageSearcherReducer,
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