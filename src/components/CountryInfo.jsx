
import "../css/CountryInfo.css";
function CountryInfo({ country }) {

   

    return (
        <div className="CountryInfo">
            <div className="flag">
                <img src={country.flags.png} alt={country.name.common} />
            </div>
            <div className="details">
                <h2>{country.name.common}</h2>
                <p>Population: {country.population}</p>
                <p>Region: {country.region}</p>
                <p>Capital: {country.capital}</p>
            </div>
        </div>

    )

}
export default CountryInfo;
