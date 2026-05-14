import React from 'react'
import { Link } from 'react-router-dom'

function Breadcrumb({title,img,page}) {
  return (
    <>
       {/* ##### Breadcrumb Area Start ##### */}
  <div className="breadcrumb-area premium-breadcrumb">
    {/* Top Breadcrumb Area */}
    <div className="top-breadcrumb-area bg-img bg-overlay d-flex align-items-center justify-content-center" style={{backgroundImage: `url(${img})`}}>
      <h2> {title}</h2>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-12">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/"><i className="fa fa-home" /> Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">{page}</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
  {/* ##### Breadcrumb Area End ##### */} 
    </>
  )
}

export default Breadcrumb
