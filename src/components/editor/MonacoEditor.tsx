"use client"

import { useEffect, useRef, useState } from "react"
import Editor, { useMonaco, type Monaco } from "@monaco-editor/react"
import * as Y from "yjs"
import { WebrtcProvider } from "y-webrtc"
import { MonacoBinding } from "y-monaco"
import { api } from "~/trpc/react"
import { Loader2, Play, TerminalSquare, X } from "lucide-react"
import { Button } from "~/components/ui/button"

interface MonacoEditorProps {
  roomId: string;
  defaultLanguage?: string;
}

export function MonacoEditor({ roomId, defaultLanguage = "javascript" }: MonacoEditorProps) {
  const editorRef = useRef<any>(null)
  const [language, setLanguage] = useState(defaultLanguage)
  const ydocRef = useRef<Y.Doc | null>(null)
  const providerRef = useRef<WebrtcProvider | null>(null)
  const bindingRef = useRef<MonacoBinding | null>(null)

  const [isSynced, setIsSynced] = useState(false)
  const [clientsCount, setClientsCount] = useState(1)
  const [output, setOutput] = useState<string | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)

  const { mutate: executeCode, isPending } = api.execution.executeCode.useMutation({
    onSuccess: (data) => {
      let finalOutput = data.stdout || "";
      if (data.compile_output) finalOutput += `\nCompiler Output:\n${data.compile_output}`;
      if (data.stderr) finalOutput += `\nStandard Error:\n${data.stderr}`;
      
      setOutput(finalOutput.trim() || "Executed successfully with no output.");
      setIsPanelOpen(true);
    },
    onError: (error) => {
      setOutput(`Error: ${error.message}`);
      setIsPanelOpen(true);
    }
  })

  const handleRunCode = () => {
    if (!editorRef.current) return;
    const code = editorRef.current.getValue();
    setOutput("Executing...")
    setIsPanelOpen(true)
    executeCode({ code, language })
  }

  useEffect(() => {
    return () => {
      bindingRef.current?.destroy()
      providerRef.current?.disconnect()
      ydocRef.current?.destroy()
    }
  }, [])

  const handleEditorDidMount = (editor: any, monaco: Monaco) => {
    editorRef.current = editor

    const ydoc = new Y.Doc()
    ydocRef.current = ydoc
    
    // Connect to WebRTC public signaling server (for demo purposes)
    const provider = new WebrtcProvider(`peercode-room-${roomId}`, ydoc, {
      signaling: ['wss://signaling.yjs.dev', 'wss://y-webrtc-signaling-eu.herokuapp.com', 'wss://y-webrtc-signaling-us.herokuapp.com']
    })
    providerRef.current = provider

    const ytext = ydoc.getText("monaco")

    // Bind Monaco to Yjs
    const binding = new MonacoBinding(
      ytext,
      editor.getModel(),
      new Set([editor]),
      provider.awareness
    )
    bindingRef.current = binding

    // Listen for connection events
    provider.on("synced", ({ synced }: { synced: boolean }) => {
      setIsSynced(synced)
    })

    // Listen for awareness changes (users joining/leaving)
    provider.awareness.on("change", () => {
      setClientsCount(provider.awareness.getStates().size)
    })

    // Assign a random color and name for the user's cursor
    const colors = ["#ff0000", "#00ff00", "#0000ff", "#ff00ff", "#00ffff", "#ffff00"]
    const color = colors[Math.floor(Math.random() * colors.length)]
    provider.awareness.setLocalStateField("user", {
      name: "Anonymous User",
      color: color,
    })
  }

  return (
    <div className="flex h-full flex-col border border-border rounded-lg overflow-hidden relative">
      <div className="flex items-center justify-between px-4 py-2 bg-secondary/30 border-b border-border text-sm">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-muted-foreground mr-2">Editor</span>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-background border border-border text-foreground text-xs rounded-md px-2 py-1 outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
            <option value="csharp">C#</option>
          </select>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <Button 
             variant="default" 
             size="sm" 
             className="h-7 px-3 text-xs bg-green-600 hover:bg-green-700 text-white" 
             onClick={handleRunCode}
             disabled={isPending}
          >
            {isPending ? <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" /> : <Play className="h-3.5 w-3.5 mr-1" />}
            Run Code
          </Button>
          <div className="flex items-center gap-1.5 border-l border-border pl-4">
            <div className={`h-2 w-2 rounded-full ${isSynced ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} />
            {isSynced ? 'Synced' : 'Syncing...'}
          </div>
          <div className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/O/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            {clientsCount} Peer{clientsCount !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: "on",
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            fontFamily: "var(--font-space-grotesk), monospace", // Optionally apply Space Grotesk here if Monaco supports standard css vars, or fallback to monospace
          }}
          onMount={handleEditorDidMount}
          loading={
            <div className="flex h-full items-center justify-center text-muted-foreground">
              Loading Editor Core...
            </div>
          }
        />
      </div>

      {/* Output Panel */}
      {isPanelOpen && (
        <div className="h-1/3 min-h-[150px] border-t border-border bg-black/40 flex flex-col">
          <div className="flex items-center justify-between px-4 py-1.5 bg-secondary/20 border-b border-border text-xs text-muted-foreground">
             <div className="flex items-center gap-2 font-semibold">
               <TerminalSquare className="h-3.5 w-3.5" />
               Execution Output
             </div>
             <button onClick={() => setIsPanelOpen(false)} className="hover:text-foreground">
               <X className="h-3.5 w-3.5" />
             </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto font-mono text-sm whitespace-pre-wrap text-foreground">
            {output}
          </div>
        </div>
      )}
    </div>
  )
}
