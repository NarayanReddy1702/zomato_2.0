import axios from "axios"
import React, { useEffect, useRef, useState } from "react"

import { BASE_URL } from "../../config"
import { useNavigate } from "react-router-dom"
import { authUser } from "../../middleware/auth.middleware"
import toast from "react-hot-toast"
import VideoCard from "../../components/VideoCard";


const Home = () => {
  const navigate = useNavigate()
  
  const [allFoodItems, setAllFoodItems] = useState([])
  const [menuOpen, setMenuOpen] = useState(false)

  const videoRefs = useRef([]) // holds DOM nodes for videos
console.log(allFoodItems);


  useEffect(()=>{
    async function fetchFoodItems(){
      try {
        const res =  await axios.get(`${BASE_URL}/food/getAllFoodItems`,{withCredentials:true})
        setAllFoodItems(res.data.allFoodItem)  
      } catch (error) {
        console.log("Failed to get all food items");
      }
    }
    fetchFoodItems()
  },[])

function getId(id){
      navigate(`/profile/${id}`)
}

  // observe videos and play the one mostly in view, pause others
  useEffect(() => {
    if (!videoRefs.current || videoRefs.current.length === 0) return

    const options = { root: null, rootMargin: "0px", threshold: [0.55] } // play when >=55% visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const vid = entry.target
        if (entry.intersectionRatio >= 0.55) {
          // play target
          const playPromise = vid.play()
          if (playPromise && playPromise.catch) playPromise.catch(() => {})
          // pause all others
          videoRefs.current.forEach((v) => {
            if (v && v !== vid) {
              try { v.pause() } catch {}
            }
          })
        } else {
          // pause when leaving view
          try { vid.pause() } catch {}
        }
      })
    }, options)

    // observe all video elements that exist
    videoRefs.current.forEach((v) => {
      if (v) observer.observe(v)
    })

    return () => {
      observer.disconnect()
    }
  }, [allFoodItems]) // re-run when items update (new videos)


const handleLogOut = async () => {
  try {
    const res = await axios.post(
      `${BASE_URL}/auth/user/logout`,
      {},
      { withCredentials: true }
    );

    if (res.status === 200) {
      // Clear all tokens from localStorage
      localStorage.removeItem("userToken");
      localStorage.removeItem("foodPartnerToken"); 

      toast.success(res.data.message || "Logged out successfully!");

      // Redirect to login page
      setTimeout(()=>{
        navigate("/user/login");
      },2000)
    }
  } catch (error) {
    console.error("Logout error:", error);
    toast.error(error.response?.data?.message || "Logout failed!");
  }
};

const handleLike = async(item)=>{
   const res = await axios.post(`${BASE_URL}/food/like`,{foodId:item._id},{withCredentials:true})
    if(res.data.like){
            console.log("Video liked");
            setAllFoodItems((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v))
        }else{
            console.log("Video unliked");
            setAllFoodItems((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v))
        }
}

const handleSave= async (item)=>{
   const res = await axios.post(`${BASE_URL}/food/save`,{foodId:item._id},{withCredentials:true})
    if(res.data.save){
            console.log("Video saved");
            setAllFoodItems((prev) => prev.map((v) => v._id === item._id ? { ...v, saveCount: v.saveCount + 1 } : v))
        }else{
            console.log("Video unsaved");
            setAllFoodItems((prev) => prev.map((v) => v._id === item._id ? { ...v, saveCount: v.saveCount - 1 } : v))
        }
}

  return (
    <>
      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none; /* Chrome, Safari and Opera */
        }
      `}</style>
      <div className={`h-screen w-full relative bg-black overflow-y-auto ${allFoodItems.length===0 && " flex flex-col  items-center justify-center gap-10"} snap-y  snap-mandatory hide-scrollbar`}>
        {/* Responsive top buttons */}
        <div className="absolute top-4 right-4 z-50">
          {/* Desktop / tablet */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate("/saved")}
              title="Saved items"
              className="bg-white p-2    rounded cursor-pointer shadow hover:bg-gray-100 flex items-center justify-center text-sm"
            >
              Saved
            </button>

            <button
              className="bg-blue-500  cursor-pointer text-white px-3 py-2 rounded text-sm hover:bg-blue-600"
              onClick={() => navigate("/food-partner/create-fooditem")}
            >
              Add Food
            </button>

            <button
              onClick={handleLogOut}
              className="bg-red-500 cursor-pointer text-white px-3 py-2 rounded text-sm hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          {/* Mobile: menu toggle */}
          <div className="md:hidden relative">
            <button
              onClick={() => setMenuOpen((s) => !s)}
              className="bg-white p-2 rounded shadow flex items-center justify-center"
              aria-expanded={menuOpen}
              aria-label="Open menu"
            >
              {/* simple hamburger icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg overflow-hidden ring-1 ring-black/5">
                <button
                  onClick={() => { setMenuOpen(false); navigate("/saved"); }}
                  className="w-full  text-left px-4 py-3 hover:bg-gray-50"
                >
                  Saved
                </button>
                <button
                  onClick={() => { setMenuOpen(false); navigate("/food-partner/create-fooditem"); }}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50"
                >
                  Add Food
                </button>
                <button
                  onClick={() => { setMenuOpen(false); handleLogOut(); }}
                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-gray-50"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {allFoodItems.length===0 ? (
          <>
            <h1 className="text-white text-3xl font-bold">There is no food item added by the Food Partner</h1>
            <button className="bg-red-500 text-white px-4 cursor-pointer py-2 rounded" onClick={()=>navigate("/food-partner/create-fooditem")}>Add Food Items</button>
          </>
        ) : (
          allFoodItems.map((item, idx) => (
            <VideoCard
              key={item._id || idx}
              item={item}
              index={idx}
              videoRefs={videoRefs}
              onLike={handleLike}
              onSave={(it) => { handleSave(it); }}
              onVisit={getId}
              onComment={(it) => navigate(`/food/${it._id}/comments`)}
            />
          ))
        )}
      </div>
    </>
  )
}

export default Home