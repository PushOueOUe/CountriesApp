import CountryInfo from "../components/CountryInfo";
import { useState, useEffect } from "react";
import { getCountries, searchCountries } from "../sevices/api";
import "../css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [Countries, setCountries] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const loadCountries = async () => {
            try {
                const data = await getCountries();
                if (data) setCountries(data);
            } catch (error) {
                console.log(error);
                setError("Failed to fetch countries. Please try again later.");
            } finally {
                setLoading(false);
            }
        }
        loadCountries();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) {
            return;
        }
        if(loading) return;


        setLoading(true);
        try {
            const searchResults = await searchCountries(searchQuery);
            if (searchResults) setCountries(searchResults);
            setError(null);

        } catch (error) {
            console.log(error);
            setError("Failed to search countries. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="Home">
            <form onSubmit={handleSearch} className="search-form">
                <input type='text' placeholder="Search for a country..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>
            <h1>Welcome to the Country Explorer App</h1>
            <p>Discover information about countries around the world.</p>
            {error && <p className="error">{error}</p>}
            {loading ? (<p>Loading countries...</p>) :
                (
                    <div className="country-list">
                        {Countries.filter(country =>
                            country.name.common.toLowerCase().startsWith(searchQuery.toLowerCase())
                        ).map((country) => (
                            <CountryInfo country={country} key={country.name.common} />
                        ))}
                    </div>
                )}
        </div>
    );
}
export default Home;