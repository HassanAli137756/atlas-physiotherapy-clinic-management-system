import {createSlice} from '@reduxjs/toolkit'



const paymentSearcherSlice = createSlice(
{
    name: "paymentSlice",
    initialState:
    {
        paymentSearchingFields: {}
    },
    reducers:
    {
        setPaymentSearchingFields: (state, action) =>
        {
            
            state.paymentSearchingFields = action.payload
        },

        removePaymentSearchingFields: (state, action) =>
        {

            state.paymentSearchingFields = {}
        }
    }
}
)


export const {removePaymentSearchingFields, setPaymentSearchingFields} = paymentSearcherSlice.actions
export const paymentSearcherReducer = paymentSearcherSlice.reducer