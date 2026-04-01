import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { RoomEditor } from "~/components/editor/RoomEditor"
import { ScrollArea } from "~/components/ui/scroll-area"
import { Separator } from "~/components/ui/separator"
import { LiveKitWrapper } from "~/components/video/LiveKitWrapper"

export default async function RoomPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { userId } = await auth();
  const { roomId } = await params;

  if (!userId) {
    redirect("/")
  }

  // Placeholder Problem Data
  const problem = {
    title: "Two Sum",
    difficulty: "EASY",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.

### Example 1:
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
\`\`\``
  }

  return (
    <div className="flex h-screen w-full flex-col bg-background overflow-hidden">
      {/* Top Navbar */}
      <header className="flex h-14 items-center justify-between border-b px-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            PeerCode AI
          </span>
          <Separator orientation="vertical" className="h-6 mx-2" />
          <span className="text-sm font-medium text-muted-foreground">Room: {roomId}</span>
        </div>
        <div className="flex items-center gap-4">
          {/* Action buttons (Run Code, Leave Room) will go here */}
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Problem Description */}
        <div className="w-1/3 min-w-[300px] border-r flex flex-col bg-card">
           <div className="p-4 border-b bg-muted/30">
             <div className="flex items-center justify-between mb-2">
                <h1 className="text-xl font-bold">{problem.title}</h1>
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-green-500/10 text-green-500 rounded-full border border-green-500/20">
                  {problem.difficulty}
                </span>
             </div>
           </div>
           <ScrollArea className="flex-1 p-6">
             <div className="prose prose-sm dark:prose-invert max-w-none">
                {/* Simplified markdown rendering for now */}
                <div dangerouslySetInnerHTML={{ __html: problem.description.replace(/\n/g, '<br/>') }} />
             </div>
           </ScrollArea>
        </div>

        {/* Center Panel: Monaco Editor */}
        <div className="flex-1 p-4 bg-background">
          <RoomEditor roomId={roomId} defaultLanguage="javascript" />
        </div>

        {/* Right Panel: Video & AI Chat (Placeholder) */}
        <div className="w-[350px] border-l flex flex-col bg-card">
           <div className="h-1/2 border-b p-4 flex flex-col">
              <h3 className="text-sm font-bold mb-4 text-muted-foreground flex items-center justify-between">
                <span>Live Video Comms</span>
                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              </h3>
              <div className="flex-1 rounded-lg overflow-hidden relative bg-black">
                 <LiveKitWrapper roomId={roomId} />
              </div>
           </div>
           <div className="flex-1 p-4 flex flex-col">
              <h3 className="text-sm font-bold mb-4 text-muted-foreground">AI Mentor Chat</h3>
              <div className="flex-1 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center">
                 <span className="text-xs text-muted-foreground">AI Chat Interface Will Go Here</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
