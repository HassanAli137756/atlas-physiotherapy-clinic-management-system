import {createSlice} from '@reduxjs/toolkit'



const searcherSlice = createSlice(
{
    name: "userSlice",
    initialState:
    {
        searchingFields: {}
    },
    reducers:
    {
        setFields: (state, action) =>
        {
            
            state.searchingFields = action.payload
        },

        removeFields: (state, action) =>
        {

            state.searchingFields = {}
        }
    }
}
)


export const {setFields, removeFields} = searcherSlice.actions
export const searcherReducer = searcherSlice.reducer