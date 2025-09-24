import React, { useContext } from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/context'

function Main() {
    const { onSent, input, setInput, loading, resultData, showResult, recentPrompt } = useContext(Context);

    return (
        <div className="main">
            <div className="nav">
                <p>  <img src={assets.gemini_icon} alt="" />GemAI</p>
                <img src={assets.user_icon} alt="" />
            </div>
            <div className="maincontainer">
                {!showResult ?
                    <>
                        <div className="greet">
                            <p>
                                <span className="blue">Hello,</span> <span className="red">Dev.</span>
                            </p>
                            <p>How can I help you today?</p>
                        </div>
                        <div className="cards">
                            <div className="card">
                                <p>Suggest beautiful places to visit in Bengaluru</p>
                                <img src={assets.compass_icon} alt="" />
                            </div>
                            <div className="card">
                                <p>Who is the most influential personality in the world</p>
                                <img src={assets.message_icon} alt="" />
                            </div>
                            <div className="card">
                                <p>Give me a code to create a "to-do-list" app</p>
                                <img src={assets.code_icon} alt="" />
                            </div>
                        </div>
                    </>
                    :
                    <div className="result">
                        <div className="result-title">
                            <img src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data">
                            <img src={assets.gemini_icon} alt="" />
                            {loading ?
                                <div className="loader">
                                    <hr />
                                    <hr />
                                    <hr />
                                </div>
                                :
                                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                            }
                        </div>
                    </div>
                }
            </div>
            <div className="bottomSearch">
                <div className='Searchbar'>
                    <input onChange={(e) => setInput(e.target.value)} value={input} type="text" placeholder='Enter your prompt here' />
                    <div>
                        <img onClick={() => onSent()} src={assets.send_icon} alt="" />
                    </div>
                </div>
                <p>The information provided might not be accurate</p>
                <p>Created by omkar contact:bhujarkaromkar@gmail.com</p>
            </div>
        </div>
    )
}

export default Main