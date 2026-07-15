const films = [
  {
    title: "Ready, up close",
    note: "The 30-day system in hand.",
    summary:
      "A close product study of a Vitora Ready bottle held in natural indoor light.",
    src: "/videos/marketing/vitora-ready-product-closeup.mp4",
    poster: "/videos/marketing/vitora-ready-product-closeup-poster.jpg"
  },
  {
    title: "Built for the everyday",
    note: "A simple place in a modern routine.",
    summary:
      "Vitora Ready is shown beside a water tumbler as part of a quiet daily setup. On-screen text reads: Not awkward. Not loud. Just Ready.",
    src: "/videos/marketing/vitora-ready-daily-routine.mp4",
    poster: "/videos/marketing/vitora-ready-daily-routine-poster.jpg"
  },
  {
    title: "Ready in real life",
    note: "A closer look at the daily system.",
    summary:
      "A presenter holds Vitora Ready and speaks directly to camera about the product in an everyday setting.",
    src: "/videos/marketing/vitora-ready-model-story.mp4",
    poster: "/videos/marketing/vitora-ready-model-story-poster.jpg"
  }
];

export function MarketingVideos() {
  return (
    <div className="marketing-video-grid">
      {films.map((film, index) => (
        <article className="marketing-video-card" key={film.src}>
          <div className="marketing-video-frame">
            <video
              controls
              playsInline
              preload="metadata"
              poster={film.poster}
              aria-label={`${film.title}. ${film.note}`}
              aria-describedby={`film-summary-${index}`}
            >
              <source src={film.src} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
            <span className="marketing-video-number mono" aria-hidden>
              0{index + 1}
            </span>
          </div>
          <div className="marketing-video-copy">
            <h3>{film.title}</h3>
            <p>{film.note}</p>
            <details className="video-summary" id={`film-summary-${index}`}>
              <summary>Visual summary</summary>
              <p>{film.summary}</p>
            </details>
          </div>
        </article>
      ))}
    </div>
  );
}
