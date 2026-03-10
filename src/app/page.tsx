import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'
import Link from 'next/link'
import { Button } from '~/components/ui/button'

export default function RootPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border/40 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/O/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <path d="m18 16 4-4-4-4" />
              <path d="m6 8-4 4 4 4" />
              <path d="m14.5 4-5 16" />
            </svg>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              PeerCode AI
            </span>
          </div>
          <div className="flex items-center gap-4">
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="ghost">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button>Get Started</Button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <UserButton 
                appearance={{
                  elements: {
                    userButtonAvatarBox: "h-9 w-9"
                  }
                }}
              />
            </SignedIn>
          </div>
        </div>
      </header>

      <main className="flex-1 container flex flex-col items-center justify-center px-4 py-16 text-center">
        <SignedOut>
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
              Real-time Collaborative <br />
              <span className="text-primary">Coding Interviews</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Practice algorithm problems with an AI mentor or a human peer. 
              Features real-time Monaco editor syncing, live execution environments, and built-in A/V communication.
            </p>
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <SignUpButton mode="modal">
                <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8">
                  Start Practicing Now
                </Button>
              </SignUpButton>
            </div>
          </div>
        </SignedOut>

        <SignedIn>
           <div className="w-full max-w-4xl space-y-8">
            <div className="text-left space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
              <p className="text-muted-foreground">Manage your interview sessions and practice rooms.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="group relative overflow-hidden rounded-xl border bg-card p-8 transition-all hover:shadow-md hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6">
                   <svg
                      xmlns="http://www.w3.org/O/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Create Interview Room</h3>
                <p className="text-muted-foreground mb-6">
                  Start a new session. Choose a problem from the bank and invite a peer or practice with the AI Mentor.
                </p>
                <Link href="/room/create" className="absolute inset-0 z-10">
                  <span className="sr-only">Create Interview Room</span>
                </Link>
                <Button variant="secondary" className="w-full relative z-20 pointer-events-none group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Create Room
                </Button>
              </div>

              <div className="group relative overflow-hidden rounded-xl border bg-card p-8 transition-all hover:shadow-md hover:-translate-y-1">
                 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6">
                   <svg
                      xmlns="http://www.w3.org/O/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                      <polyline points="10 17 15 12 10 7" />
                      <line x1="15" x2="3" y1="12" y2="12" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Join with Link</h3>
                <p className="text-muted-foreground mb-6">
                  Have an invite code? Enter your existing interview room to collaborate with your partner immediately.
                </p>
                <Link href="/join" className="absolute inset-0 z-10">
                  <span className="sr-only">Join Interview Room</span>
                </Link>
                <Button variant="secondary" className="w-full relative z-20 pointer-events-none group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Join Room
                </Button>
              </div>
            </div>
           </div>
        </SignedIn>
      </main>
    </div>
  )
}
