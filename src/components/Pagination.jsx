import React from 'react'

export const Pagination = ({postperpage,totalposts,paginate}) => {
    const pageNumbers = []

    for(let i = 1 ; i <= Math.ceil(totalposts/postperpage); i++) {
        pageNumbers.push(i)
    }
  return (
    <nav>
        <ul className='pagination'>
              {
                pageNumbers.map(number => (
                    <li className='page-item' key={number}>
                    <a onClick={() => paginate(number)} href="!#" className='page-link'>
                        {number}
                    </a>
                    </li>
                ))
              }
        </ul>
    </nav>
  )
}
