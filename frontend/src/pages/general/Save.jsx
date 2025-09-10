import React, { useEffect, useState, useRef } from 'react'
import axios from "axios"
import { BASE_URL } from '../../config'
import VideoCard from '../../components/VideoCard'
import { useNavigate } from 'react-router-dom'

const Save = () => {
  const [video,setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const videoRefs = useRef([])
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    axios.get(`${BASE_URL}/food/save`, { withCredentials: true })
      .then(response => {
        const data = response.data || {}
        const arr = Array.isArray(data.savedFoods) ? data.savedFoods : Array.isArray(data) ? data : []
        const savedFoods = arr.map((item) => {
          const food = item?.foodId || item?.food || item
          return {
            _id: food?._id,
            video: food?.video,
            name: food?.name,
            description: food?.description,
            likeCount: food?.likeCount ?? (food?.likes?.length ?? 0),
            savesCount: food?.savesCount ?? (food?.saveCount ?? (food?.saves?.length ?? 0)),
            commentsCount: food?.commentsCount ?? (food?.comments?.length ?? 0),
            foodPartner: food?.foodPartner,
            // keep flags if present
            isLiked: item?.isLiked ?? food?.isLiked,
            isSaved: true
          }
        })
        if (!mounted) return
        setVideos(savedFoods)
      })
      .catch(err => {
        console.error("Failed to fetch saved items", err)
        if (mounted) setError(err?.response?.data?.message || err.message || "Failed to load saved items")
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => { mounted = false; videoRefs.current = [] }
  }, [])

  console.log(video);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <div className="text-red-500">{error}</div>
      <button onClick={() => window.location.reload()} className="bg-red-500 text-white px-4 py-2 rounded">Retry</button>
    </div>
  )

  return (
    <div className="h-screen w-full bg-black overflow-y-auto snap-y snap-mandatory">
      <div className="absolute top-6 left-6 z-50">
        <button onClick={() => navigate("/")} className="bg-white px-3 py-2 rounded shadow">Browse</button>
      </div>

      {video.length === 0 ? (
        <div className="min-h-screen flex items-center justify-center text-white">No saved items</div>
      ) : (
        video.map((item, idx) => (
          <VideoCard
            key={item._id || idx}
            item={item}
            index={idx}
            videoRefs={videoRefs}
            onLike={undefined}
            onSave={undefined}
            onVisit={(id) => navigate(`/profile/${id}`)}
            showLike={false}
            showSave={false}
            showComment={false}
          />
        ))
      )
      }
    </div>
  )
}

export default Save
