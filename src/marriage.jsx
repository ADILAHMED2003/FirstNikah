

// import "./marriage.css";
// import arabImg from "./assests/arabic.png"
// import SearchImg from "./assests/search.png"
// import notifyImg from "./assests/notification.png"
// import communicateImg from "./assests/communication.png"
// import photosImg from "./assests/photo.png"
// import mobileImg from "./assests/mobilesoul.png"


// import { useNavigate } from "react-router-dom";
// import { useLocation } from "react-router-dom";
// // import { motion } from "framer-motion";




// export default function Attachment() {
//     const navigate = useNavigate()
//     const location = useLocation()
//     const data = location.state;



//     return (
//         <div style={{ width: "100%" }}>
//             <div className="backGroundImg">
//                 <div className="textUnderImg">
//                     {/* <h1>welcome {data}</h1> */}
//                     {/* <h1>Welcome, {data?.[0]}</h1>  */}
//                     <div className="welcome">
//                         {data?.[0] && (
//                             <h1>Welcome, {data[0]}!,<br />May your Nikah journey begin with love and barakah</h1>
//                         )}
//                     </div>

//                     <h1>The Most Preferred Muslim Matrimony Site for Nikah</h1>
//                     <h2>We make your nikah dream come true -<br /> Begin your journey with us  <br /> to complete half our deen</h2>

//                 </div>
//                 <div >
//                     <div>
//                         <a><img className="arabicImg" src={arabImg} alt="image is not found" /></a>
//                         <button onClick={() => navigate("/marriagelogin")}
//                             className="loginButton" type="submit">
//                             Login
//                         </button>
//                         <form className="formlanguageSelector">
//                             {/* <label htmlFor="languages">Choose a language:</label> */}
//                             <select className="languageSelector">
//                                 <option value="English">English</option>
//                                 <option value="France">Tamil</option>
//                                 <option value="France">Français</option>
//                                 <option value="Arabic">العربية</option>
//                                 <option value="Urdu">اُردُو</option>
//                                 <option value="Indonasia">Indonesia</option>
//                                 <option value="Turkey">Türkçe</option>
//                             </select>
//                             {/* <input type="submit" value="submit"/> */}

//                         </form>
//                     </div>
//                 </div>
//                 <div>
//                     <div className="registerAndDownloadNikkah">  {/*register and google and apple play button */}
//                         <button onClick={() =>
//                             navigate("/marriageregister")} className="register" type="submit"> Register Free </button>
//                         <button className="DownloadNikkah" type="submit">Download Nikah.com App Now</button>
//                         <a
//                             className="btn btn-google"
//                             href="https://play.google.com/store"
//                             target="_blank"
//                             // rel="noopener noreferrer"
//                             title="Google Play"
//                         >
//                             Google Play
//                         </a>

//                         <a
//                             className="abtn btn-apple"
//                             href="https://apps.apple.com/us/app/id123456789"
//                             target="_blank"
//                             // rel="noopener noreferrer"
//                             title="App Store"
//                         >
//                             App Store
//                         </a>
//                     </div>
//                 </div>
//             </div>





//             <div className="parent2">
//                 <div>
//                     <a><img className="searchImg" src={SearchImg} alt="image is not found" /></a>
//                     <h1 style={{ color: '#1059b3' }}>Find best muslim match</h1>
//                     <p>Find the right match from the city of your choice.</p>
//                     {/* </div> */}
//                     {/* <div> */}
//                     <a><img className="photoImg" src={photosImg} alt="image is not found" /></a>
//                     <h1 style={{ color: '#1059b3' }}>Add more photos</h1>
//                     <p>More pictures gives you more visibility.</p>
//                 </div>

//                 <div>
//                     <a><img className="communicationImg" src={communicateImg} alt="image is not found" /></a>
//                     <h1 style={{ color: '#1059b3' }}>Direct communication</h1>
//                     <p>Communicate with confidence. Every profile is genuine and 100% mobile verified.</p>
//                     {/* </div> */}
//                     {/* <div> */}
//                     <a><img className="notificationImg" src={notifyImg} alt="image is not found" /></a>
//                     <h1 className="notifiedClass" style={{ color: '#1059b3' }}>Get notified</h1>
//                     <p>Get notified promptly with our regular alerts!.</p>

//                 </div>
//             </div >




//             <div className="parent3">
//                 <a><img className="mobileImg" src={mobileImg} alt="image is not found" /></a>
//                 <div className="parent3Content">
//                     <div className="nikkahMobile">
//                         <h1>Nikah.com - Mobile App</h1>
//                         <p>Download now and communicate with muslim matches on-the-go!</p>
//                         <hr></hr>
//                     </div>
//                     <div>
//                         <h1>Search Profiles Anytime! Anywhere!!</h1>
//                         {/* <p> Quick access <br/>
//                     Instant notifications<br/>
//                     Search on the go<br/>
//                     Ease of use<br/>
//                     Search the profiles with just a swipe</p> */}

//                         <ul>
//                             <li>Quick access</li>
//                             <li>Instant notifications</li>
//                             <li>Search on the go</li>
//                             <li>Search the profiles with just a swipe</li>
//                         </ul>
//                     </div>

//                     <button className="DownloadNikkah" type="submit">Download Nikah.com App Now</button>
//                     <div className="parent3GoogleAndAppleButton">
//                         <a
//                             className="btn btn-google"
//                             href="https://play.google.com/store"
//                             target="_blank"
//                             // rel="noopener noreferrer"
//                             title="Google Play"
//                         >
//                             Google Play
//                         </a>

//                         <a
//                             className="abtn btn-apple"
//                             href="https://apps.apple.com/us/app/id123456789"
//                             target="_blank"
//                             // rel="noopener noreferrer"
//                             title="App Store    "
//                         >
//                             App Store
//                         </a>
//                     </div>
//                 </div>
//             </div>
//             <div className="parent4">
//                 <div className="parenttt4">
//                     <h1>Connecting Muslim Brides & Grooms Globally for Nikah</h1>
//                     <h2>Proudly stepping into 27th year of success..!</h2>
//                 </div>
//                 <br />
//                 <p>Muslim Marriage in Islam is part of half our deen. Nikah.com are the pioneers of exclusive
//                     Muslim Matrimony service trusted by Muslims worldwide since 1998. Our aim is to help <em><b>single
//                         muslims for marriage</b> </em>as well as divorced / widowed find their Islamic soul mate and to complete
//                     half our deen. Our platform has helped more islamic brothers and Muslima globally find their
//                     suitable Muslim match for nikkah. Our Nikah Matrimony site connects <em><b>millions of Islamic muslim
//                         brides or muslim grooms looking for their perfect muslim match</b></em>. We are constantly using innovative
//                     ideas to enhance your zawaj search experience. Single Muslim looking for divorced Muslim, Widow Muslim
//                     for second marriage or be a reverted Muslim, Nikah.com's Muslim Shaadi site is your solution.
//                     Come be a part of us and we shall make your Nikah / Muslim Shaadi / Zawaj dream come true. In sha Allah.<br />

//                     We were the first to cater to the needs of Muslim prospects worldwide. Our Matrimonial site for Muslims
//                     connects millions of Muslim <em><b> brides and grooms looking for their perfect Muslim match</b></em>. We are constantly
//                     using innovative ideas to enhance your search experience. We are determined to use our Muslim matrimonial
//                     website to benefit the Muslim ummah at large. Come be a part of us and we shall make your Nikah / Shaadi
//                     dream come true. <em><b>Insha Allah.</b></em></p>
//             </div>




//             <div className="parent5">
//                 <h1 >Search By Popular Nikah Muslim Matchmaking Sites</h1>
//                 {/* <hr style={{color:"black",width:"85rem"}}></hr> */}
//                 <div className="locationGap">
//                     <div className="boxLocation">
//                         <div className="locationSide">
//                             <h2>By Location</h2>
//                         </div>
//                         <p>Australia</p>
//                         <p>Bangladesh</p>
//                         <p>Canada</p>
//                         <p>India</p>
//                         <p>Kuwait</p>
//                         <p>Malaysia</p>
//                         <p>Palistan</p>
//                         <p>Saudi Arabia</p>
//                         <p>Singapore</p>
//                         <p>South Africa</p>
//                         <div className="uae">
//                             <p >UAE</p>
//                             <p>United States</p>
//                             <p>United Kingdom</p>
//                         </div>
//                     </div>
//                 </div>

//                 <div >
//                     <div className="LanguageGap">
//                         <div className="boxLanguage">
//                             <div className="by_language_align">
//                                 <h2>By Language </h2>
//                             </div>
//                             <p>Afrikaans</p>
//                             <p>Arab</p>
//                             <p>Bengali</p>
//                             <p>English</p>
//                             <p>French</p>
//                             <p>German</p>
//                             <p>Gujarati</p>
//                             <p>Hindi</p>
//                             <p>Urdu</p>
//                             <p>Kannada</p>
//                             <p>Malayalam</p>
//                             <div className="marathi">
//                                 <p>Marathi</p>
//                                 <p>Persian</p>
//                                 <p>Tamil</p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="boxKeywords">
//                     <div className="by_keyword_align">
//                         <h2>By Keywords </h2>
//                     </div>
//                     <p>Muslim Matrimony </p>
//                     <p>Muslim Marriage </p>
//                     <p>Muslim Matches </p>
//                     <p>Muslim Shaadi </p>
//                     <p>Muslim Dating </p>
//                     <p>Single Muslim </p>
//                 </div>
//             </div>

//             {/* </div> */}


//         </div >

//     );
// }   



import "./marriage.css";
import arabImg from "./assests/arabic.png"
import SearchImg from "./assests/search.png"
import notifyImg from "./assests/notification.png"
import communicateImg from "./assests/communication.png"
import photosImg from "./assests/photo.png"
import mobileImg from "./assests/mobilesoul.png"
import nikkahImg from "./assests/nikkahimg.jpg"

import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function Attachment() {
    const navigate = useNavigate()
    const location = useLocation()
    const data = location.state;

    return (
        <div>
            {/* Hero Section */}
            <div className="backGroundImg" style={{ backgroundImage: `url(${nikkahImg})` }}>
                <img className="arabicImg" src={arabImg} alt="Arabic logo" />

                {(!localStorage.getItem("userregisterdata") && !localStorage.getItem("userData")) && (
                    <button onClick={() => navigate("/marriagelogin")} className="loginButton" type="button">
                        Log In
                    </button>)}

                {(localStorage.getItem("userregisterdata") || localStorage.getItem("userData")) && (
                    <button onClick={() => localStorage.clear()} className="loginButton" type="button">
                        Logout
                    </button>)}

                <select className="languageSelector">
                    <option value="English">English</option>
                    <option value="France">Français</option>
                    <option value="Arabic">العربية</option>
                    <option value="Urdu">اُردُو</option>
                    <option value="Indonasia">Indonesia</option>
                    <option value="Turkey">Türkçe</option>
                </select>

                <div className="textUnderImg">

                    <div className="welcome">
                        {localStorage.getItem("userregisterdata") || localStorage.getItem("userData") ? (
                            <>
                                <h1>
                                    Welcome! {JSON.parse(localStorage.getItem("userregisterdata") || localStorage.getItem("userData")).username}
                                </h1>
                                <h2>
                                    May your Nikah journey begin with love and barakah 💍
                                </h2>
                            </>
                        ) : (""
                        )}
                    </div>


                    <h1>The Most Preferred Muslim Matrimony Site for Nikah</h1>
                    <h2>We make your nikah dream come true -<br /> Begin your journey with us <br /> to complete half our deen</h2>
                </div>

                <div className="registerAndDownloadNikkah">

                    {(!localStorage.getItem("userregisterdata") && !localStorage.getItem("userData")) && (
                        <button
                            onClick={() => navigate("/marriageregister")}
                            className="register"
                            type="button"
                        >
                            Register Free
                        </button>
                    )}
                    {(localStorage.getItem("userregisterdata") || localStorage.getItem("userData")) && (
                        <button
                            onClick={() => navigate("/details")}
                            className="register"
                            type="button"
                        >
                            Fill The Details...
                        </button>
                    )}


                    <button className="DownloadNikkah" type="button">Download Nikah.com App Now</button>
                    <a className="btn btn-google" href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" title="Google Play">
                        Google Play
                    </a>
                    <a className="abtn btn-apple" href="https://apps.apple.com/us/app/id123456789" target="_blank" rel="noopener noreferrer" title="App Store">
                        App Store
                    </a>
                </div>
            </div>

            {/* Features Section */}
            <div className="parent2">
                <div>
                    <img className="searchImg" src={SearchImg} alt="Search" />
                    <h1>Find best muslim match</h1>
                    <p>Find the right match from the city of your choice.</p>
                </div>
                <div>
                    <img className="communicationImg" src={communicateImg} alt="Communication" />
                    <h1>Direct communication</h1>
                    <p>Communicate with confidence. Every profile is genuine and 100% mobile verified.</p>
                </div>
                <div>
                    <img className="photoImg" src={photosImg} alt="Photos" />
                    <h1>Add more photos</h1>
                    <p>More pictures gives you more visibility.</p>
                </div>
                <div>
                    <img className="notificationImg" src={notifyImg} alt="Notifications" />
                    <h1>Get notified</h1>
                    <p>Get notified promptly with our regular alerts!</p>
                </div>
            </div>

            {/* Mobile App Section */}
            <div className="parent3">
                <img className="mobileImg" src={mobileImg} alt="Mobile app" />
                <div className="parent3Content">
                    <div className="nikkahMobile">
                        <h1>Nikah.com - Mobile App</h1>
                        <p>Download now and communicate with muslim matches on-the-go!</p>
                        <hr />
                    </div>
                    <h1>Search Profiles Anytime! Anywhere!!</h1>
                    <ul>
                        <li>Quick access</li>
                        <li>Instant notifications</li>
                        <li>Search on the go</li>
                        <li>Search the profiles with just a swipe</li>
                    </ul>
                    <button className="DownloadNikkah" type="button">Download Nikah.com App Now</button>
                    <div className="parent3GoogleAndAppleButton">
                        <a className="btn btn-google" href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" title="Google Play">
                            Google Play
                        </a>
                        <a className="abtn btn-apple" href="https://apps.apple.com/us/app/id123456789" target="_blank" rel="noopener noreferrer" title="App Store">
                            App Store
                        </a>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="parent4">
                <div className="parenttt4">
                    <h1>Connecting Muslim Brides & Grooms Globally for Nikah</h1>
                    <h2>Proudly stepping into 27th year of success..!</h2>
                </div>
                <p>Muslim Marriage in Islam is part of half our deen. Nikah.com are the pioneers of exclusive
                    Muslim Matrimony service trusted by Muslims worldwide since 1998. Our aim is to help <em><b>single
                        muslims for marriage</b></em> as well as divorced / widowed find their Islamic soul mate and to complete
                    half our deen. Our platform has helped more islamic brothers and Muslima globally find their
                    suitable Muslim match for nikkah. Our Nikah Matrimony site connects <em><b>millions of Islamic muslim
                        brides or muslim grooms looking for their perfect muslim match</b></em>. We are constantly using innovative
                    ideas to enhance your zawaj search experience. Single Muslim looking for divorced Muslim, Widow Muslim
                    for second marriage or be a reverted Muslim, Nikah.com's Muslim Shaadi site is your solution.
                    Come be a part of us and we shall make your Nikah / Muslim Shaadi / Zawaj dream come true. In sha Allah.<br /><br />

                    We were the first to cater to the needs of Muslim prospects worldwide. Our Matrimonial site for Muslims
                    connects millions of Muslim <em><b>brides and grooms looking for their perfect Muslim match</b></em>. We are constantly
                    using innovative ideas to enhance your search experience. We are determined to use our Muslim matrimonial
                    website to benefit the Muslim ummah at large. Come be a part of us and we shall make your Nikah / Shaadi
                    dream come true. <em><b>Insha Allah.</b></em>
                </p>
            </div>

            {/* Search By Section */}
            <div className="parent5">
                <h1>Search By Popular Nikah Muslim Matchmaking Sites</h1>

                <div className="searchSection">
                    <h2 className="sectionTitle">By Location</h2>
                    <div className="searchItems">
                        <span>Australia</span>
                        <span>Bangladesh</span>
                        <span>Canada</span>
                        <span>Egypt</span>
                        <span>France</span>
                        <span>Germany</span>
                        <span>India</span>
                        <span>Indonesia</span>
                        <span>Kuwait</span>
                        <span>Malaysia</span>
                        <span>Pakistan</span>
                        <span>Saudi Arabia</span>
                        <span>Singapore</span>
                        <span>South Africa</span>
                        <span>United Arab Emirates</span>
                        <span>United Kingdom</span>
                        <span>United States</span>
                    </div>
                </div>

                <div className="searchSection">
                    <h2 className="sectionTitle">By Language</h2>
                    <div className="searchItems">
                        <span>Afrikaans</span>
                        <span>Arab</span>
                        <span>Bengali</span>
                        <span>English</span>
                        <span>French</span>
                        <span>German</span>
                        <span>Gujarati</span>
                        <span>Hindi</span>
                        <span>Indonesian</span>
                        <span>Kannada</span>
                        <span>Malay</span>
                        <span>Malayalam</span>
                        <span>Marathi</span>
                        <span>Pashto</span>
                        <span>Persian</span>
                        <span>Punjabi</span>
                        <span>Sindhi</span>
                        <span>Somali</span>
                        <span>Swahili</span>
                        <span>Tamil</span>
                        <span>Telugu</span>
                        <span>Urdu</span>
                    </div>
                </div>

                <div className="searchSection">
                    <h2 className="sectionTitle">By Keywords</h2>
                    <div className="searchItems">
                        <span>Muslim Matrimony</span>
                        <span>Muslim Marriage</span>
                        <span>Muslim Matchmaking</span>
                        <span>Muslim Matches</span>
                        <span>Muslim Shaadi</span>
                        <span>Single Muslim</span>
                        <span>Muslim Dating</span>
                    </div>
                </div>
            </div>
        </div>
    );
}