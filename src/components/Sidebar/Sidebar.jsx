import React, { useState, useContext } from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/context'

function Sidebar() {

    const [extended, setextended] = useState(false)
    const { prevPrompts, setPrevPrompts, onSent, newChat } = useContext(Context)


  return (
    <div className="sidebar">
      {/* Menu */}
      <div className="menu">
        <img onClick={()=>setextended(!extended)} src={assets.menu_icon} alt="" />
        <div onClick={() => newChat()} className="newchat">
            <img src={assets.plus_icon} alt="" />
            {extended ? <p>New chat</p> : null}
        </div>
      </div>

      {/* Recent */}
      <div className="recent">
        <p className="recent-title">Recent</p>
        {prevPrompts.map((item, index) => {
          return (
            <div key={index} onClick={() => onSent(item)} className="recent-entry">
              <img src={assets.message_icon} alt="" />
              {extended ? <p>{item.slice(0, 18)}...</p> : null}
            </div>
          )
        })}
      </div>

      {/* Bottom items */}
      <div className="bottom">
        <div className="bottom-item">
          <img src={assets.question_icon} alt="" />
          {extended?<p>Help</p>:null}
        </div>
        <div className="bottom-item">
          <img src={assets.history_icon} alt="" />
          {extended?<p>Activity</p>:null}
        </div>
        <div className="bottom-item">
          <img src={assets.setting_icon} alt="" />
          {extended?<p>Setting</p>:null}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
