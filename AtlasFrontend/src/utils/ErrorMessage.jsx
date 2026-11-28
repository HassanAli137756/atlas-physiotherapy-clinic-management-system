import React from 'react'

function ErrorMessage(
    {
        message = "",
        classes = ""
    }
) {
    return (
    <div className={`flex justify-center text-red-500 italic ${classes}`}>
        <p>

            {message}

        </p>
    </div>
    )
}

export {ErrorMessage}