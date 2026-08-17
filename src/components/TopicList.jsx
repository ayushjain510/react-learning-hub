function TopicList() {

  const topics = [
    "JSX",
    "Components",
    "Props",
    "State",
    "Conditional Rendering"
  ];

  return (
    <section id="topics" className="topics-section">
      <div className="container">

        <h2 className="fw-bold mb-4">
          React Topics
        </h2>

        <div className="list-group">
          {topics.map((topic, index) => (
            <div
              className="list-group-item"
              key={index}
            >
              {topic}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TopicList;