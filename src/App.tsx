import { useState } from 'react'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { SignUp } from './pages/SignUp'
import { ResetPassword } from './pages/ResetPassword'
import { UpdatePassword } from './pages/UpdatePassword'
import { WelcomeWorkspace } from './pages/WelcomeWorkspace'
import { CreateSpace } from './pages/CreateSpace'
import { JoinSpace } from './pages/JoinSpace'
import { InviteCode } from './pages/InviteCode'
import { HomeWelcome } from './pages/HomeWelcome'
import { Budget } from './pages/Budget'
import { PlanBudget } from './pages/PlanBudget'

function App() {
  const [currentPage, setCurrentPage] = useState<string>('login')

  const renderPage = () => {
    switch (currentPage) {
      case 'login': return <Login />
      case 'signup': return <SignUp />
      case 'reset-password': return <ResetPassword />
      case 'update-password': return <UpdatePassword />
      case 'welcome-workspace': return <WelcomeWorkspace />
      case 'create-space': return <CreateSpace />
      case 'join-space': return <JoinSpace />
      case 'invite-code': return <InviteCode />
      case 'home': return <Home />
      case 'home-welcome': return <HomeWelcome />
      case 'budget': return <Budget />
      case 'plan-budget': return <PlanBudget />
      default: return <Login />
    }
  }

  return (
    <div className="min-h-screen">
      <div className="fixed top-4 right-4 z-[100] bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/20 flex flex-wrap gap-2 max-w-[300px]">
        {['login', 'signup', 'reset-password', 'update-password', 'welcome-workspace', 'create-space', 'join-space', 'invite-code', 'home', 'home-welcome', 'budget', 'plan-budget'].map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`text-[10px] px-2 py-1 rounded ${currentPage === page ? 'bg-primary text-white' : 'bg-white/10 text-white/50'}`}
          >
            {page}
          </button>
        ))}
      </div>
      {renderPage()}
    </div>
  )
}

export default App
