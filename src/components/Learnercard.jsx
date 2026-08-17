function LearnerCard({ name, role, skill, status }) {
  const isActive = status === "Active";

  return (
    <div className="card learner-card h-100 border-0 shadow-sm">
      <div className="card-body p-4">

        <div className="learner-avatar mb-3">
          {name.charAt(0)}
        </div>

        <h4 className="mb-1">{name}</h4>

        <p className="text-primary fw-semibold mb-2">
          {role}
        </p>

        <p className="text-secondary mb-3">
          Current focus: {skill}
        </p>

        <span
          className={`badge ${
            isActive ? "bg-success" : "bg-secondary"
          }`}
        >
          {status}
        </span>

        <p
          className={`mt-3 mb-3 ${
            isActive ? "text-success" : "text-secondary"
          }`}
        >
          {isActive
            ? `${name} is actively learning React.`
            : `${name} is currently taking a break from React learning.`}
        </p>

        <small className="text-secondary">
          Learning Status
        </small>

        <p
          className={`mb-0 ${
            isActive ? "text-success" : "text-secondary"
          }`}
        >
          {isActive
            ? `${name} is actively learning React.`
            : `${name} is currently taking a break from React learning.`}
        </p>

      </div>
    </div>
  );
}

export default LearnerCard;