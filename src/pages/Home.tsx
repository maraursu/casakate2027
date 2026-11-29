import { Link } from "react-router-dom";
import { useEffect } from "react";
import { RsvpForm } from "../components/RsvpForm";
import { event } from "../site";

export function Home() {
  useEffect(() => {
    if (window.location.hash === "#rsvp") document.getElementById("rsvp")?.scrollIntoView();
  }, []);
  return (
    <article className="stack tight">
      <section className="hero-card compact">
        <h1 className="hero-oneline">{event.title}</h1>
        <p className="welcome-copy">welcome to casa kate - we are sooo excited to have you! This website is your one stop shop for kate&apos;s bachelorette information &lt; 3 pls follow the steps below xooooo</p>
        <ol className="welcome-steps">
          <li>Fill out the survey below.</li>
          <li>
            Review the <Link to="/agenda">weekend agenda</Link>,{" "}
            <Link to="/travel">travel &amp; stay</Link>,{" "}
            <Link to="/costs">cost breakdown</Link>, and{" "}
            <Link to="/girls">the girlsssss</Link> tabs.
          </li>
          <li>
            Head to the{" "}
            <Link to="/planning">secreeeet planning tab</Link> and add any fun
            ideas or surprises for the weekend! (no kates allowed)
          </li>
        </ol>
      </section>

      <RsvpForm />
    </article>
  );
}
