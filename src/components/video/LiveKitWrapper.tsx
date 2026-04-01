"use client"

import {
  LiveKitRoom,
  VideoConference,
  GridLayout,
  ParticipantTile,
  RoomAudioRenderer,
  ControlBar,
  useTracks,
} from "@livekit/components-react"
import "@livekit/components-styles"
import { useEffect, useState } from "react"
import { Track } from "livekit-client"
import { Loader2 } from "lucide-react"

interface LiveKitWrapperProps {
  roomId: string;
}

export function LiveKitWrapper({ roomId }: LiveKitWrapperProps) {
  const [token, setToken] = useState("")

  useEffect(() => {
    (async () => {
      try {
        const resp = await fetch(`/api/livekit?room=${roomId}`)
        const data = await resp.json()
        if (data.token) {
          setToken(data.token)
        } else {
          setToken("ERROR")
        }
      } catch (e) {
        console.error("Failed to fetch livekit token:", e)
        setToken("ERROR")
      }
    })()
  }, [roomId])

  if (token === "") {
    return (
      <div className="flex h-full w-full items-center justify-center text-muted-foreground flex-col gap-4">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-sm">Connecting to Video Server...</p>
      </div>
    )
  }

  if (token === "ERROR" || !process.env.NEXT_PUBLIC_LIVEKIT_URL) {
    return (
      <div className="flex h-full w-full items-center justify-center text-muted-foreground flex-col gap-4 p-4 text-center">
        <p className="text-sm font-semibold text-red-500">LiveKit Configuration Missing</p>
        <p className="text-xs">Please add LIVEKIT_API_KEY, LIVEKIT_API_SECRET, and NEXT_PUBLIC_LIVEKIT_URL to your .env file.</p>
      </div>
    )
  }

  return (
    <LiveKitRoom
      video={true}
      audio={true}
      token={token}
      connect={true}
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
      data-lk-theme="default"
      className="h-full w-full rounded-lg overflow-hidden border border-border/60 bg-black/60"
    >
      <VideoConference />
      <RoomAudioRenderer />
    </LiveKitRoom>
  )
}
