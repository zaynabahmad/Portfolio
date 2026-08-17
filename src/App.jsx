import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import WorkingToward from './components/WorkingToward'
import RoboticsWork from './components/RoboticsWork'
import MoreProjectsCTA from './components/MoreProjectsCTA'
import Education from './components/Education'
import ToolsTech from './components/ToolsTech'
import GetInTouch from './components/GetInTouch'
import Footer from './components/Footer'
import ProjectsPage from './components/ProjectsPage'

export default function App() {
  const [page, setPage] = useState('home')

  const handleNavigate = (p) => {
    setPage(p)
    window.scrollTo(0, 0)
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <Nav page={page} onNavigate={handleNavigate} />
      <main>
        {page === 'home' ? (
          <>
            <Hero />
            <WorkingToward />
            <RoboticsWork />
            <MoreProjectsCTA onNavigate={handleNavigate} />
            <Education />
            <ToolsTech />
            <GetInTouch />
          </>
        ) : (
          <ProjectsPage />
        )}
      </main>
      <Footer />
    </div>
  )
}
