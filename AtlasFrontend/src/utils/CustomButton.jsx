import React from 'react'
import {useNavigate} from 'react-router-dom'

function CustomButton(
{
    path="",
    name="",
    type="button",
    isAllowedDefaultClasses=true,
    classes="",
    onClick=null

}
) 
{
    const navigate = useNavigate()
    return (
        <button
            type={type}
            onClick={() => (onClick ? onClick() : path?.length > 0 ? navigate(path) : null)}
            className={` ${classes} ${isAllowedDefaultClasses ? "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 sm:w-auto" : null}`}
        >
            {name}
        </button>
    )
}

export {CustomButton}