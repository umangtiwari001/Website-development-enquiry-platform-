import { useAuth } from "../store/auth"
import "./Service.css";

export const Service = () => {
  const { services } = useAuth();

  return (
    <section className="section-server">
      <div className="container">
        <h1 className="main-heading">Services</h1>
      </div>

      {/* container ke andar grid-three-cols alag rakho */}
      <div className="container">
        <div className="grid-three-cols">
          {services.map((curElem, index) => {
            const { price, description, provider, service } = curElem;
            return (
              <div className="card" key={index}>
                <div className="card-image">
                  <img src="images/design.png" alt="our services info" />
                </div>

                <div className="card-details">
                  <div className="grid-two-cols">
                    <p>{provider}</p>
                    <p>{price}</p>
                  </div>
                  <h2>{service}</h2>
                  <p>{description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
