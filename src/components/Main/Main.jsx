import React, { useContext } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  return (
    <div className='main'>
      <div className="nav">
        <p style={{ fontWeight: 'bold' }}>Promptify</p> {/* Bold name */}
        <img src="/Promptivia.jpg" alt="" />
      </div>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p><span> Hey there!</span></p>
              <p>Ready to make your ideas happen today? 🚀</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <img src="/Promptivia.jpg" alt="" />
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              <img src={assets.bot_icon} alt="" /> 
              {loading ? (
                <div className='loader'>
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Enter a prompt here"
            />
            <div>
              <>
  {/* Hidden file input */}
  <input
    type="file"
    id="fileUpload"
    style={{ display: 'none' }}
    onChange={(e) => {
      if (e.target.files && e.target.files[0]) {
        console.log("File selected:", e.target.files[0]);
        // You can handle the uploaded file here
      }
    }}
  />

  {/* Gallery icon */}
  <img
    src={assets.gallery_icon}
    alt="Upload"
    onClick={(e) => {
      // Add pop animation
      e.target.classList.add('icon-pop');
      setTimeout(() => e.target.classList.remove('icon-pop'), 200);

      // Trigger hidden file input
      document.getElementById('fileUpload').click();
    }}
    style={{ cursor: "pointer" }}
  />
</>


              <img src={assets.mic_icon} alt="" />
              {input ? (
                <img
                  onClick={() => onSent()}
                  src={assets.send_icon}
                  alt=""
                  style={{ cursor: "pointer" }}
                />
              ) : null}
            </div>
          </div>
          <p className='bottom-info'>
            Promptify may display inaccurate info, including about people, so double check its responses. Your privacy and Promptify Apps.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
