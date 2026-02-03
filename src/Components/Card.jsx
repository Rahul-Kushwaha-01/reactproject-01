import React from 'react'

const Card = (props) => {
  return (
    <div>
      {/* <div className="main"> */}
        <div className="card">
            <div className="top">
                <div className='available'>Available</div>
                <h2>$55/hr</h2>
            </div>
            <div className='centre'>
            <img src={props.img} alt="" />
            <h1>{props.name}</h1>
            <h2>{props.designer}</h2>
            <div className="ability">
            <div className='ui'>UI</div>
            <div className='ui'>UX</div>
            <div className='ui'>Photoshop</div>
            <div className='ui'>+5</div>
            </div>
            <h4>{props.description}</h4>
            </div>

            <div className="bottom">
                <h1>View Profile</h1>
            </div>
        </div>
      </div>
    // </div>
  )
}

export default Card
