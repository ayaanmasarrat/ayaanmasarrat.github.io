export default function AegisTopology({ zones }) {
  return (
    <figure className="aegis-figure">
      <div className="aegis-topology" aria-hidden="true">
        <div className="aegis-topology-zones">
          {zones.map((zone) => (
            <div className="aegis-topology-path" key={zone.namespace}>
              <div className="aegis-endpoint">
                <p className="aegis-node-role">{zone.role}</p>
                <p>{zone.namespace}</p>
                <p>
                  {zone.endpointIf} {zone.endpointAddr}
                </p>
              </div>
              <div className="aegis-connector">
                <span className="aegis-connector-line" />
                <p>
                  {zone.firewallIf}
                  <span>{zone.firewallAddr}</span>
                </p>
              </div>
              <p className="aegis-path-target">aeg-fw</p>
            </div>
          ))}
        </div>
        <div className="aegis-topology-bus" />
        <div className="aegis-firewall">
          <p className="aegis-node-role">Firewall</p>
          <p>aeg-fw · table inet aegis</p>
          <p>No upstream gateway or default route</p>
        </div>
      </div>
      <figcaption>
        aeg-emp eth0 10.10.10.10/24 connects to fw-emp 10.10.10.1/24. aeg-srv eth0
        10.10.20.10/24 connects to fw-srv 10.10.20.1/24. aeg-gst eth0 10.10.30.10/24 connects
        to fw-gst 10.10.30.1/24. All three paths terminate in aeg-fw, which has no upstream
        gateway or default route.
      </figcaption>
    </figure>
  )
}
