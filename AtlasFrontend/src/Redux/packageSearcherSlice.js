import {createSlice} from '@reduxjs/toolkit'



const packageSearcherSlice = createSlice(
{
    name: "userSlice",
    initialState:
    {
        packageSearchingFields: {}
    },
    reducers:
    {
        setPackageSearchingFields: (state, action) =>
        {
            
            state.packageSearchingFields = action.payload
        },

        removePackageSearchingFields: (state, action) =>
        {

            state.packageSearchingFields = {}
        }
    }
}
)


export const {setPackageSearchingFields, removePackageSearchingFields} = packageSearcherSlice.actions
export const packageSearcherReducer = packageSearcherSlice.reducer