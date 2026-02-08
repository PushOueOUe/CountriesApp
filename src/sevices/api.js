const BASE_URL=`https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital`
export const getCountries=async()=>{
        const response=await fetch(BASE_URL);
        const data=await response.json();   
        return data;
}
export const searchCountries=async(name)=>{
        const response=await fetch(`https://restcountries.com/v3.1/name/${name}`);
        const data=await response.json();   
        return data;
}
    