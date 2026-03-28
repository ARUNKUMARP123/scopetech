export default function Skills() {
  return (
    <section id="skills" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center mb-4">Skills</h2>

        <p>React</p>
        <div className="progress mb-3">
          <div className="progress-bar" style={{width:"90%"}}></div>
        </div>

        <p>Node.js</p>
        <div className="progress mb-3">
          <div className="progress-bar bg-success" style={{width:"85%"}}></div>
        </div>

        <p>MongoDB</p>
        <div className="progress mb-3">
          <div className="progress-bar bg-warning" style={{width:"80%"}}></div>
        </div>
      </div>
    </section>
  )
}