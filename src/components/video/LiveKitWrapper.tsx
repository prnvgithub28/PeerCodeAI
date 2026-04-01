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
        setToken(data.token)
      } catch (e) {
        console.error("Failed to fetch livekit token:", e)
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

  return (
    <LiveKitRoom
      video={true}
      audio={true}
      token={token}
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
      data-lk-theme="default"
      className="h-full w-full rounded-lg overflow-hidden border border-border/60 bg-black/60"
    >
      <VideoConference />
      <RoomAudioRenderer />
    </LiveKitRoom>
  )
}
