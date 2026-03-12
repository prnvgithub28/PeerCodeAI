"use client"

import dynamic from "next/dynamic"
import { Loader2 } from "lucide-react"

// In Next.js App Router, 'ssr: false' is only permitted inside Client Components.
// This wrapper securely dynamically loads the editor to prevent 'window is not defined' from y-webrtc.
const DynamicMonacoEditor = dynamic(
  () => import("./MonacoEditor").then((mod) => mod.MonacoEditor),
  { 
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-muted-foreground p-4 bg-background border border-border rounded-lg">
        <Loader2 className="h-6 w-6 animate-spin mr-2" />
        Loading Editor Core...
      </div>
    )
  }
)

interface RoomEditorProps {
  roomId: string;
  defaultLanguage?: string;
}

export function RoomEditor({ roomId, defaultLanguage = "javascript" }: RoomEditorProps) {
  return <DynamicMonacoEditor roomId={roomId} defaultLanguage={defaultLanguage} />
}
