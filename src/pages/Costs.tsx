import { costs } from "../site";

export function Costs() {
  return (
    <article className="stack tight">
      <header className="page-head">
        <h1>Cost breakdown</h1>
      </header>

      <section className="panel">
        <p className="fine">{costs.how}</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>What</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {costs.lines.map((line) => (
                <tr key={line.item}>
                  <td>
                    {line.item}
                    {line.note ? <p className="fine">{line.note}</p> : null}
                  </td>
                  <td>{line.estimate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p><strong>Estimated total: about $490–$750 per person.</strong></p>
        <p className="fine">Includes the house, groceries, and 1–3 tastings. Dinners, travel, transportation, bottles, and alcohol are extra.</p>
      </section>
    </article>
  );
}
