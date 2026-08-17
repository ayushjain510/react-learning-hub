import './App.css'

import Navbar from './components/Navbar'
import WelcomeHeader from './components/WelcomeHeader'
import LearnerCard from './components/Learnercard'
import TopicList from './components/TopicList'
import Footer from './components/Footer'

function App() {

  const learners = [
    {
      id: 1,
      name: "Ayush",
      role: "Frontend Learner",
      skill: "React Components",
      status: "Active"
    },
    {
      id: 2,
      name: "Aryan",
      role: "UI Developer",
      skill: "Bootstrap",
      status: "Inactive"
    },
    {
      id: 3,
      name: "Prakash",
      role: "JavaScript Learner",
      skill: "Props and JSX",
      status: "Active"
    }
  ]

  return (
    <>
      <Navbar />

      <WelcomeHeader />

      <section id="learners" className="learners-section">
        <div className="container">

          <div className="section-heading text-center">
            <p className="text-primary fw-semibold mb-2">
              CUSTOM COMPONENTS
            </p>

            <h2 className="fw-bold">
              Meet the Learners
            </h2>

            <p className="text-secondary">
              Each card uses the same reusable LearnerCard component.
            </p>
          </div>

          {learners.length === 0 ? (
            <div className="alert alert-warning text-center">
              No learners are currently available.
            </div>
          ) : (
            <div className="row g-4 mt-4">
              {learners.map((learner) => (
                <div
                  className="col-md-4"
                  key={learner.id}
                >
                  <LearnerCard
                    name={learner.name}
                    role={learner.role}
                    skill={learner.skill}
                    status={learner.status}
                  />
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      <TopicList />

      <Footer />
    </>
  )
}

export default App