function WelcomeHeader() {
  return (
    <section id="home" className="welcome-section text-center">
      <div className="container">
        <p className="text-primary fw-semibold mb-2">
          FULL STACK DEVELOPMENT LAB
        </p>

        <h1 className="display-4 fw-bold">
          Explore React with Vite
        </h1>

        <p className="lead text-secondary mx-auto">
          This application demonstrates reusable React components, props,
          conditional rendering, custom messages, fragments, and Bootstrap.
        </p>

        <button className="btn btn-primary btn-lg mt-3">
          Explore React Topics
        </button>
      </div>
    </section>
  );
}

export default WelcomeHeader;