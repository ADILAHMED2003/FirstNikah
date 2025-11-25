// import React from "react";
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function Getprofile() {
//     const navigate = useNavigate();
//     const [user, setUser] = useState(null);
//     const [profiles, setProfiles] = useState([]);
//     const [regData, setRegData] = useState("");

//     useEffect(() => {
//         const Fetchprofile = async () => {
//             try {
//                 const response = await axios.get("http://localhost:5000/user/profile");
//                 const profiles = response.data.map(detail => ({
//                     id: detail._id,
//                     email: detail.email,
//                     fullName: detail.fullName,
//                     dateOfBirth: detail.dateOfBirth,
//                     age: detail.age,
//                     height: detail.height,
//                     weight: detail.weight,
//                     maritalStatus: detail.maritalStatus,
//                     physicalStatus: detail.physicalStatus,
//                     motherTongue: detail.motherTongue,
//                     nationality: detail.nationality,
//                     currentCity: detail.currentCity,
//                     currentCountry: detail.currentCountry,
//                     profilePhoto: detail.profilePhoto ? `http://localhost:5000${detail.profilePhoto}` : null,
//                     aboutMe: detail.aboutMe,
//                     partnerPreferences: detail.partnerPreferences,
//                     religion: detail.religion,
//                     caste: detail.caste,
//                     values: detail.values,
//                     spiritualLevel: detail.spiritualLevel,
//                     highestQualification: detail.highestQualification,
//                     fieldOfStudy: detail.fieldOfStudy,
//                     occupation: detail.occupation,
//                     annualIncome: detail.annualIncome,
//                     workLocation: detail.workLocation,
//                     fatherOccupation: detail.fatherOccupation,
//                     motherOccupation: detail.motherOccupation,
//                     siblings: detail.siblings,
//                     familyType: detail.familyType,
//                     familyValues: detail.familyValues,
//                     familyLocation: detail.familyLocation,
//                     preferredAgeMin: detail.preferredAgeMin,
//                     preferredAgeMax: detail.preferredAgeMax,
//                     preferredHeightMin: detail.preferredHeightMin,
//                     preferredHeightMax: detail.preferredHeightMax,
//                     preferredMaritalStatus: detail.preferredMaritalStatus,
//                     preferredEducation: detail.preferredEducation,
//                     preferredProfession: detail.preferredProfession,
//                     preferredReligiousLevel: detail.preferredReligiousLevel,
//                     preferredLocation: detail.preferredLocation,
//                     created_on: detail.created_on,
//                     profileStatus: detail.profileStatus,
//                     lastUpdated: detail.lastUpdated
//                 }));

//                 setProfiles(profiles);
//                 console.log("Fetched profiles:", profiles);

//             } catch (error) {
//                 console.error("Error fetching profiles:", error);
//                 alert("Failed to fetch profiles");
//             }
//         };

//         Fetchprofile();
//     }, []);

//     useEffect(() => {
//         const storedData = localStorage.getItem("userData") || localStorage.getItem("userregisterdata");
//         if (!storedData) return;

//         const parsedData = JSON.parse(storedData);
//         const registeredEmail = parsedData?.userregisterdata?.email || parsedData?.email;

//         const fetchProfiles = async () => {
//             try {
//                 const response = await axios.get("http://localhost:5000/get_user");
//                 const users = response.data.data;

//                 if (Array.isArray(users)) {
//                     const matchedUser = users.find((u) => u.email === registeredEmail);
//                     setUser(matchedUser || null);
//                 } else {
//                     console.error("Expected an array, got:", users);
//                 }
//             } catch (error) {
//                 console.error("Error fetching profiles:", error);
//             }
//         };

//         fetchProfiles();
//     }, []);

//     // Find the current user's profile
//     const currentUserProfile = profiles.find(profile => profile.email === user?.email);

//     return (
//         <div>
//             <h2>Your Profile</h2>
//             {currentUserProfile ? (
//                 <div className="user-profile">
//                     {/* Profile Photo */}
//                     {currentUserProfile.profilePhoto && (
//                         <div className="profile-photo-section">
//                             <img 
//                                 src={currentUserProfile.profilePhoto} 
//                                 alt="Profile" 
//                                 className="profile-image"
//                             />
//                         </div>
//                     )}
                    
//                     <h3>{currentUserProfile.fullName}</h3>
                    
//                     {/* Personal Details */}
//                     <div className="profile-section">
//                         <h4>🧍‍♂️ Personal Details</h4>
//                         <p><strong>Full Name:</strong> {currentUserProfile.fullName}</p>
//                         <p><strong>Date of Birth:</strong> {currentUserProfile.dateOfBirth}</p>
//                         <p><strong>Age:</strong> {currentUserProfile.age}</p>
//                         <p><strong>Height:</strong> {currentUserProfile.height} cm</p>
//                         <p><strong>Weight:</strong> {currentUserProfile.weight} kg</p>
//                         <p><strong>Marital Status:</strong> {currentUserProfile.maritalStatus}</p>
//                         <p><strong>Physical Status:</strong> {currentUserProfile.physicalStatus}</p>
//                         <p><strong>Mother Tongue:</strong> {currentUserProfile.motherTongue}</p>
//                         <p><strong>Nationality:</strong> {currentUserProfile.nationality}</p>
//                         <p><strong>Current Location:</strong> {currentUserProfile.currentCity}, {currentUserProfile.currentCountry}</p>
//                     </div>

//                     {/* Religious Details */}
//                     <div className="profile-section">
//                         <h4>🕊️ Religious & Cultural Details</h4>
//                         <p><strong>Religion:</strong> {currentUserProfile.religion}</p>
//                         <p><strong>Caste/Community:</strong> {currentUserProfile.caste}</p>
//                         <p><strong>Values:</strong> {currentUserProfile.values}</p>
//                         <p><strong>Spiritual Level:</strong> {currentUserProfile.spiritualLevel}</p>
//                     </div>

//                     {/* Education & Profession */}
//                     <div className="profile-section">
//                         <h4>🎓 Education & Profession</h4>
//                         <p><strong>Highest Qualification:</strong> {currentUserProfile.highestQualification}</p>
//                         <p><strong>Field of Study:</strong> {currentUserProfile.fieldOfStudy}</p>
//                         <p><strong>Occupation:</strong> {currentUserProfile.occupation}</p>
//                         <p><strong>Annual Income:</strong> {currentUserProfile.annualIncome}</p>
//                         <p><strong>Work Location:</strong> {currentUserProfile.workLocation}</p>
//                     </div>

//                     {/* Family Details */}
//                     <div className="profile-section">
//                         <h4>🏡 Family Details</h4>
//                         <p><strong>Father's Occupation:</strong> {currentUserProfile.fatherOccupation}</p>
//                         <p><strong>Mother's Occupation:</strong> {currentUserProfile.motherOccupation}</p>
//                         <p><strong>Siblings:</strong> {currentUserProfile.siblings}</p>
//                         <p><strong>Family Type:</strong> {currentUserProfile.familyType}</p>
//                         <p><strong>Family Values:</strong> {currentUserProfile.familyValues}</p>
//                         <p><strong>Family Location:</strong> {currentUserProfile.familyLocation}</p>
//                     </div>

//                     {/* About Me */}
//                     <div className="profile-section">
//                         <h4>📝 About Me</h4>
//                         <p>{currentUserProfile.aboutMe}</p>
//                     </div>

//                     {/* Partner Preferences */}
//                     <div className="profile-section">
//                         <h4>❤️ Partner Preferences</h4>
//                         <p><strong>Age Range:</strong> {currentUserProfile.preferredAgeMin} - {currentUserProfile.preferredAgeMax} years</p>
//                         <p><strong>Height Range:</strong> {currentUserProfile.preferredHeightMin} - {currentUserProfile.preferredHeightMax} cm</p>
//                         <p><strong>Marital Status:</strong> {currentUserProfile.preferredMaritalStatus}</p>
//                         <p><strong>Education:</strong> {currentUserProfile.preferredEducation}</p>
//                         <p><strong>Profession:</strong> {currentUserProfile.preferredProfession}</p>
//                         <p><strong>Religious Level:</strong> {currentUserProfile.preferredReligiousLevel}</p>
//                         <p><strong>Location:</strong> {currentUserProfile.preferredLocation}</p>
//                         <p><strong>Description:</strong> {currentUserProfile.partnerPreferences}</p>
//                     </div>
//                 </div>
//             ) : (
//                 <p>No matching profile found</p>
//             )}
//         </div>
//     );
// }



import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./getProfile.css"

export default function Getprofile() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    
    const [profiles, setProfiles] = useState([]);
    const [regData, setRegData] = useState("");

    useEffect(() => {
        const Fetchprofile = async () => {
            try {
                const response = await axios.get("http://localhost:5000/user/profile");
                console.log("API Response:", response.data); // Check what you're getting
                
                // Fix: Handle different response formats
                let profilesData = response.data;
                
                // If response.data is an object with data property
                if (response.data && Array.isArray(response.data.data)) {
                    profilesData = response.data.data;
                }
                // If response.data is already an array
                else if (Array.isArray(response.data)) {
                    profilesData = response.data;
                }
                // If it's a single object
                else if (response.data && typeof response.data === 'object') {
                    profilesData = [response.data];
                }
                // If no data or unexpected format
                else {
                    console.log("Unexpected response format:", response.data);
                    profilesData = [];
                }

                const profiles = profilesData.map(detail => ({
                    id: detail._id,
                    email: detail.email,
                    fullName: detail.fullName,
                    dateOfBirth: detail.dateOfBirth,
                    age: detail.age,
                    height: detail.height,
                    weight: detail.weight,
                    maritalStatus: detail.maritalStatus,
                    physicalStatus: detail.physicalStatus,
                    motherTongue: detail.motherTongue,
                    nationality: detail.nationality,
                    currentCity: detail.currentCity,
                    currentCountry: detail.currentCountry,
                    profilePhoto: detail.profilePhoto ? `http://localhost:5000${detail.profilePhoto}` : null,
                    aboutMe: detail.aboutMe,
                    partnerPreferences: detail.partnerPreferences,
                    religion: detail.religion,
                    caste: detail.caste,
                    values: detail.values,
                    spiritualLevel: detail.spiritualLevel,
                    highestQualification: detail.highestQualification,
                    fieldOfStudy: detail.fieldOfStudy,
                    occupation: detail.occupation,
                    annualIncome: detail.annualIncome,
                    workLocation: detail.workLocation,
                    fatherOccupation: detail.fatherOccupation,
                    motherOccupation: detail.motherOccupation,
                    siblings: detail.siblings,
                    familyType: detail.familyType,
                    familyValues: detail.familyValues,
                    familyLocation: detail.familyLocation,
                    preferredAgeMin: detail.preferredAgeMin,
                    preferredAgeMax: detail.preferredAgeMax,
                    preferredHeightMin: detail.preferredHeightMin,
                    preferredHeightMax: detail.preferredHeightMax,
                    preferredMaritalStatus: detail.preferredMaritalStatus,
                    preferredEducation: detail.preferredEducation,
                    preferredProfession: detail.preferredProfession,
                    preferredReligiousLevel: detail.preferredReligiousLevel,
                    preferredLocation: detail.preferredLocation,
                    created_on: detail.created_on,
                    profileStatus: detail.profileStatus,
                    lastUpdated: detail.lastUpdated
                }));

                setProfiles(profiles);
                console.log("Processed profiles:", profiles);

            } catch (error) {
                console.error("Error fetching profiles:", error);
                alert("Failed to fetch profiles");
            }
        };

        Fetchprofile();
    }, []);

    useEffect(() => {
        const storedData = localStorage.getItem("userData") || localStorage.getItem("userregisterdata");
        if (!storedData) return;

        const parsedData = JSON.parse(storedData);
        const registeredEmail = parsedData?.userregisterdata?.email || parsedData?.email;

        const fetchProfiles = async () => {
            try {
                const response = await axios.get("http://localhost:5000/get_user");
                const users = response.data.data;

                if (Array.isArray(users)) {
                    const matchedUser = users.find((u) => u.email === registeredEmail);
                    setUser(matchedUser || null);
                } else {
                    console.error("Expected an array, got:", users);
                }
            } catch (error) {
                console.error("Error fetching profiles:", error);
            }
        };

        fetchProfiles();
    }, []);

    // Find the current user's profile
    const currentUserProfile = profiles.find(profile => profile.email === user?.email);

    return (
        <div>
            <h2>Your Profile</h2>
            {currentUserProfile ? (
                <div className="user-profile">
                    {/* Profile Photo */}
                    {currentUserProfile.profilePhoto && (
                        <div className="profile-photo-section">
                            <img 
                                src={currentUserProfile.profilePhoto} 
                                alt="Profile" 
                                className="profile-image"
                            />
                        </div>
                    )}
                    
                    <h3>{currentUserProfile.fullName}</h3>
                    
                    {/* Personal Details */}
                    <div className="profile-section">
                        <h4>🧍‍♂️ Personal Details</h4>
                        <p><strong>Full Name:</strong> {currentUserProfile.fullName}</p>
                        <p><strong>Date of Birth:</strong> {currentUserProfile.dateOfBirth}</p>
                        <p><strong>Age:</strong> {currentUserProfile.age}</p>
                        <p><strong>Height:</strong> {currentUserProfile.height} cm</p>
                        <p><strong>Weight:</strong> {currentUserProfile.weight} kg</p>
                        <p><strong>Marital Status:</strong> {currentUserProfile.maritalStatus}</p>
                        <p><strong>Physical Status:</strong> {currentUserProfile.physicalStatus}</p>
                        <p><strong>Mother Tongue:</strong> {currentUserProfile.motherTongue}</p>
                        <p><strong>Nationality:</strong> {currentUserProfile.nationality}</p>
                        <p><strong>Current Location:</strong> {currentUserProfile.currentCity}, {currentUserProfile.currentCountry}</p>
                    </div>

                    {/* Religious Details */}
                    <div className="profile-section">
                        <h4>🕊️ Religious & Cultural Details</h4>
                        <p><strong>Religion:</strong> {currentUserProfile.religion}</p>
                        <p><strong>Caste/Community:</strong> {currentUserProfile.caste}</p>
                        <p><strong>Values:</strong> {currentUserProfile.values}</p>
                        <p><strong>Spiritual Level:</strong> {currentUserProfile.spiritualLevel}</p>
                    </div>

                    {/* Education & Profession */}
                    <div className="profile-section">
                        <h4>🎓 Education & Profession</h4>
                        <p><strong>Highest Qualification:</strong> {currentUserProfile.highestQualification}</p>
                        <p><strong>Field of Study:</strong> {currentUserProfile.fieldOfStudy}</p>
                        <p><strong>Occupation:</strong> {currentUserProfile.occupation}</p>
                        <p><strong>Annual Income:</strong> {currentUserProfile.annualIncome}</p>
                        <p><strong>Work Location:</strong> {currentUserProfile.workLocation}</p>
                    </div>

                    {/* Family Details */}
                    <div className="profile-section">
                        <h4>🏡 Family Details</h4>
                        <p><strong>Father's Occupation:</strong> {currentUserProfile.fatherOccupation}</p>
                        <p><strong>Mother's Occupation:</strong> {currentUserProfile.motherOccupation}</p>
                        <p><strong>Siblings:</strong> {currentUserProfile.siblings}</p>
                        <p><strong>Family Type:</strong> {currentUserProfile.familyType}</p>
                        <p><strong>Family Values:</strong> {currentUserProfile.familyValues}</p>
                        <p><strong>Family Location:</strong> {currentUserProfile.familyLocation}</p>
                    </div>

                    {/* About Me */}
                    {currentUserProfile.aboutMe && (
                        <div className="profile-section">
                            <h4>📝 About Me</h4>
                            <p>{currentUserProfile.aboutMe}</p>
                        </div>
                    )}

                    {/* Partner Preferences */}
                    <div className="profile-section">
                        <h4>❤️ Partner Preferences</h4>
                        <p><strong>Age Range:</strong> {currentUserProfile.preferredAgeMin} - {currentUserProfile.preferredAgeMax} years</p>
                        <p><strong>Height Range:</strong> {currentUserProfile.preferredHeightMin} - {currentUserProfile.preferredHeightMax} cm</p>
                        <p><strong>Marital Status:</strong> {currentUserProfile.preferredMaritalStatus}</p>
                        <p><strong>Education:</strong> {currentUserProfile.preferredEducation}</p>
                        <p><strong>Profession:</strong> {currentUserProfile.preferredProfession}</p>
                        <p><strong>Religious Level:</strong> {currentUserProfile.preferredReligiousLevel}</p>
                        <p><strong>Location:</strong> {currentUserProfile.preferredLocation}</p>
                        <p><strong>Description:</strong> {currentUserProfile.partnerPreferences}</p>
                    </div>
                </div>
            ) : (
                <p>No matching profile found</p>
            )}
        </div>
    );
}