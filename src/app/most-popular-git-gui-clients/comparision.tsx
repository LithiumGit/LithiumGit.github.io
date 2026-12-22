import { PopularGitClients } from "../../lib/constants/PopularGitClients";

export function Comparision(){
    return (
      <div>
        <h2 className="pt-5">Best Git GUI Clients Compared: Platforms, Price, and Best Use</h2>
        <table className="comparison-table">
          <caption className="small pt-2" style={{captionSide:"bottom"}}>
            {PopularGitClients.list.length} Git desktop applications compared by platform, price, and best use.
            Prices and plans change often; check each vendor&apos;s site before buying.
          </caption>
          <thead>
            <tr>
              <th>Git Desktop App</th>
              <th>Platform</th>
              <th>Price</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            {PopularGitClients.list.map(client=>(
              <tr key={client.name}>
                <td>{client.name === "LithiumGit" ? <strong>{client.name}</strong> : client.name}</td>
                <td>{client.os.replace(", &", ",")}</td>
                <td>{client.price}</td>
                <td>{client.shortBestFor || client.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
}
