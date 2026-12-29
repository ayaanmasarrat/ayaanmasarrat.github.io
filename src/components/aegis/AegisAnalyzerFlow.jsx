function Arrow() {
  return (
    <div className="aegis-flow-arrow" aria-hidden="true">
      <span />
    </div>
  )
}

export default function AegisAnalyzerFlow() {
  return (
    <figure className="aegis-figure">
      <div className="aegis-analyzer" aria-hidden="true">
        <div className="aegis-flow-stage">
          <p className="aegis-node-role">1. Inputs</p>
          <p>nftables JSON export</p>
          <p>Expected flows</p>
        </div>
        <Arrow />
        <div className="aegis-flow-stage">
          <p className="aegis-node-role">2. Parse</p>
          <p>parser.py</p>
        </div>
        <Arrow />
        <div className="aegis-flow-stage">
          <p className="aegis-node-role">3. Check</p>
          <div className="aegis-flow-split">
            <p>evaluator.py</p>
            <p>checks.py</p>
          </div>
        </div>
        <div className="aegis-flow-join" aria-hidden="true">
          <span />
          <span />
        </div>
        <Arrow />
        <div className="aegis-flow-stage">
          <p className="aegis-node-role">4. Report</p>
          <p>Terminal and JSON outputs</p>
        </div>
      </div>
      <figcaption>
        Inputs are the nftables JSON export and expected flows. parser.py parses them.
        evaluator.py and checks.py both feed reporting. main.py orchestrates the process.
        model.py is a shared modeling and matching library.
      </figcaption>
    </figure>
  )
}
