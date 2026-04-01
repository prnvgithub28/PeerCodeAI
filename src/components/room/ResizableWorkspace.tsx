"use client"

import { Group, Panel, Separator } from "react-resizable-panels"
import { GripVertical } from "lucide-react"

interface ResizableWorkspaceProps {
  problemPanel: React.ReactNode;
  editorPanel: React.ReactNode;
  rightPanel: React.ReactNode;
}

function ResizeHandle() {
  return (
    <Separator
      className="relative flex items-center justify-center transition-colors hover:bg-primary/20 active:bg-primary/40 data-[separator]:cursor-col-resize"
      style={{
        flexBasis: "6px",
        background: "hsl(var(--border) / 0.6)",
      }}
    >
      <div className="pointer-events-none absolute z-10 flex h-8 w-4 items-center justify-center rounded-sm border border-border bg-muted shadow-sm">
        <GripVertical className="h-3 w-3 text-muted-foreground" />
      </div>
    </Separator>
  )
}

export function ResizableWorkspace({ problemPanel, editorPanel, rightPanel }: ResizableWorkspaceProps) {
  return (
    <Group orientation="horizontal" className="flex-1 overflow-hidden">
      {/* Left Panel: Problem Description */}
      <Panel
        id="problem"
        defaultSize="33%"
        minSize="15%"
        maxSize="50%"
      >
        {problemPanel}
      </Panel>

      <ResizeHandle />

      {/* Center Panel: Code Editor */}
      <Panel
        id="editor"
        defaultSize="34%"
        minSize="25%"
      >
        {editorPanel}
      </Panel>

      <ResizeHandle />

      {/* Right Panel: Video & AI Chat */}
      <Panel
        id="comms"
        defaultSize="33%"
        minSize="15%"
        maxSize="45%"
      >
        {rightPanel}
      </Panel>
    </Group>
  )
}
