export default function Projects() {
  return (
    <section id="projects" className="container py-5 text-center">
      <h2 className="mb-4">Projects</h2>

      <div className="row">
        <div className="col-md-6">
          <div className="card p-3">
            <h5>URL Shortener</h5>
            <p>React + Node + MongoDB</p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3">
            <h5>E-commerce Cart</h5>
            <p>Redux Toolkit</p>
          </div>
        </div>
      </div>
    </section>
  )
}