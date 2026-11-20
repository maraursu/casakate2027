import type { Venue } from "../site";
import { days, selectedWinery } from "../site";

function VenueCards({ venues }: { venues: Venue[] }) {
  return (
    <ul className="option-grid">
      {venues.map((spot) => (
        <li key={spot.name} className="option-card">
          <div className="option-tags">
            {spot.listed ? (
              <span className="tag butter">On our list</span>
            ) : null}
            {spot.nearby ? <span className="tag sky">Near the house</span> : null}
          </div>
          <h3>{spot.name}</h3>
          <p className="place-where">{spot.where}</p>
          {spot.link ? (
            <p className="option-link">
              <a href={spot.link} target="_blank" rel="noreferrer">
                Visit the tasting room site
              </a>
            </p>
          ) : null}
          <dl className="facts">
            <div>
              <dt>Large party</dt>
              <dd>{spot.group}</dd>
            </div>
            <div>
              <dt>Fee</dt>
              <dd>{spot.fee}</dd>
            </div>
            <div>
              <dt>Also know</dt>
              <dd>{spot.extra}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}

export function Agenda() {
  return (
    <article className="stack tight">
      <header className="page-head">
        <h1>Weekend agenda</h1>
      </header>

      <section className="panel winery-lock">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Saturday anchor</p>
            <h2>{selectedWinery.name}</h2>
          </div>
          <span className="status">Shortlist locked</span>
        </div>
        <p>
          We’re building Saturday around one great tasting room, then keeping the rest
          of the day walkable and loose in Healdsburg.
        </p>
        <div className="winery-lock-grid">
          <div>
            <span className="lock-label">Where</span>
            <strong>{selectedWinery.where}</strong>
          </div>
          <div>
            <span className="lock-label">Booking move</span>
            <strong>Email the group before the weekend fills up.</strong>
          </div>
          <div>
            <span className="lock-label">Current hours</span>
            <strong>Friday + Saturday, noon–9 pm</strong>
          </div>
        </div>
        <div className="winery-lock-actions">
          <a className="btn" href={selectedWinery.link} target="_blank" rel="noreferrer">
            Open Martha Stoumen
          </a>
          <p className="fine">
            Walk-ins are welcome, but a reservation is the safer move for our full group.
            Reconfirm the flight and minimum spend when we book.
          </p>
        </div>
      </section>

      <ol className="days">
        {days.map((day) => (
          <li key={day.key} className={`day day-${day.color}`}>
            <div className="day-head">
              <h2 className="day-name">
                {day.name}
                <span className="day-label"> - {day.label}</span>
              </h2>
              <p className="day-date">{day.date}</p>
            </div>
            <ol className="beats">
              {day.beats.map((beat) => (
                <li key={beat.title}>
                  <p className="beat-time">{beat.time}</p>
                  <h2>{beat.title}</h2>
                  <p className="beat-detail">{beat.detail}</p>
                  {beat.venues ? <VenueCards venues={beat.venues} /> : null}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </article>
  );
}
