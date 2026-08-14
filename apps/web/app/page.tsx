export default function Home() {
  return (
    <main className="home">
      <aside className="sidebar">
        <div className="brand">Legal AI</div>

        <nav>
          <a className="active" href="/">Home</a>
          <a href="#">Matters</a>
          <a href="#">Materials</a>
          <a href="#">Legal Research</a>
          <a href="#">Conferences</a>
          <a href="#">Evidence</a>
          <a href="#">Documents</a>
        </nav>

        <div className="sidebarBottom">
          <a href="#">Settings</a>
        </div>
      </aside>

      <section className="content">
        <div className="topbar">
          <span>Law Firm Workspace</span>
          <span className="avatar">A</span>
        </div>

        <div className="hero">
          <p className="eyebrow">LEGAL WORKSPACE</p>
          <h1>What are we working on today?</h1>
          <p className="subtitle">
            Start a matter, upload material, or ask the AI about an existing matter.
          </p>

          <div className="composer">
            <textarea
              aria-label="Ask about a matter"
              placeholder="Ask about a matter or start something new..."
            />
            <div className="composerActions">
              <button>Upload</button>
              <button>Conference</button>
              <button>Scan</button>
              <button className="primary">Ask AI</button>
            </div>
          </div>

          <div className="quickActions">
            <button>+ New Matter</button>
            <button>Upload Material</button>
            <button>Legal Research</button>
          </div>
        </div>

        <section className="recent">
          <div className="sectionHeader">
            <h2>Recent Matters</h2>
            <button>View all</button>
          </div>

          <div className="matterGrid">
            <article className="matterCard">
              <div>
                <span className="status">ACTIVE</span>
                <h3>Example Matter</h3>
                <p>Civil Litigation · High Court</p>
              </div>
              <span className="arrow">→</span>
            </article>

            <article className="matterCard">
              <div>
                <span className="status">ACTIVE</span>
                <h3>Another Matter</h3>
                <p>Commercial · High Court</p>
              </div>
              <span className="arrow">→</span>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}
