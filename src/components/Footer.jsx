import React from 'react'

export default function Footer(){
    return(
        <Footer className='bg-blue-600 text-blue-500 text-center py-4 '>
            <p>© {new Date().getFullYear()} My Site. All rights reserved.

            </p>

        </Footer>
    )
}