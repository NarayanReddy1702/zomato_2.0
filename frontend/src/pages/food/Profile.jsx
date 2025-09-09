import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Profile = () => {
    const {id}=useParams()
    const navigate = useNavigate()
      const [profile,setProfile]=useState(null)
      const [video, setVideo] = useState([])
      console.log(profile);
      console.log(video);
      
    
    useEffect(()=>{
      
        async function getFoodPartnerProfileById(){
          try {
            const res = await axios.get(`http://localhost:5000/api/profile/${id}`,{withCredentials:true})
          setProfile(res.data.FoodItem)
          setVideo(res.data.FoodItem.foodItems)
          } catch (error) {
            console.log("While getting food partner profile",error);
            
          }
        }
        getFoodPartnerProfileById()
    },[])


  return (
    <div className="min-h-screen bg-gradient-to-br relative from-red-50 to-red-50 py-12 px-4 sm:px-6 lg:px-8">
       <button onClick={()=>navigate("/")} className='bg-red-500 text-white px-4 py-2 rounded cursor-pointer absolute top-10 left-10 hover:bg-red-600'>Back to Home</button>
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-red-500 h-32"></div>
          <div className="px-6 pb-8 -mt-16 relative">
            <div className="flex justify-center">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                className="h-32 w-32 object-cover rounded-full border-4 border-white shadow-lg"
              />
            </div>
            <h1 className="text-3xl font-bold text-center mt-4 text-gray-800">{profile?.name}</h1>
            <p className='text-center text-md text-red-500 font-semibold'>{profile?.address}</p>
            
            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-red-50 rounded-xl p-6 text-center shadow-md">
                <div className="text-4xl font-bold text-red-600">30</div>
                <div className="text-lg text-red-800 mt-2">Total Meals</div>
                <div className="text-sm text-red-500 mt-1">Delicious creations</div>
              </div>
              <div className="bg-red-50 rounded-xl p-6 text-center shadow-md">
                <div className="text-4xl font-bold text-red-600">45</div>
                <div className="text-lg text-red-800 mt-2">Total Serves</div>
                <div className="text-sm text-red-500 mt-1">People served</div>
              </div>
            </div>
          </div>
        </div>

        {/* Videos Section */}
        <div className="mt-12">
          <h2 className="text-2xl justify-center font-bold text-gray-800 mb-6 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Cooking Videos
          </h2>
          
          <div className="flex flex-wrap max-[599px]:gap-5 gap-10 items-center justify-center">
            {video.map(video => (
              <div key={video._id} className="bg-white max-[599px]:w-40 max-  w-60  rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <video muted src={video.video} alt={video.name} className="object-cover max-[599px]:h-50 h-70 w-full" />
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 line-clamp-2 max-[599px]:text-base text-xl">{video.name.slice(0,20)}...</h3>
                  <div className="flex items-center mt-2 text-gray-500 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


export default Profile
