import React, { useState } from "react";
import CountryList from "./components/CountryList";

function App() {
  const [countries, setCountries] = useState([]);
  const addCountry = () => {
    const name = prompt("Enter country name:");
    if (name) {
      setCountries([...countries, { id: Date.now(), name, states: [] }]);
    }
  };

  const editCountry = (countryId) => {
  const existingCountry = countries.find((c) => c.id === countryId);
  const newName = prompt("Edit country name:", existingCountry.name); // pre-filled current name

  if (newName && newName.trim() !== "") {
    const confirmUpdate = window.confirm("Are you sure you want to update this country?");
    if (confirmUpdate) {
      const updated = countries.map((c) =>
        c.id === countryId ? { ...c, name: newName.trim() } : c
      );
      updateCountries(updated);
      alert("Country updated successfully!");
    } else {
      alert("Country update cancelled.");
    }
  } else {
    alert("Invalid or empty country name. Update cancelled.");
  }
};



  const deleteCountry = (id) => {
  if (window.confirm("Are you sure you want to delete this country?")) {
    setCountries(countries.filter((c) => c.id !== id));
    alert("Country deleted successfully!");
  }
};

  const updateCountries = (updatedCountries) => setCountries(updatedCountries);

  return (
    <div style={{ padding: "20px" }}>
      <h1> Country, State, City Management</h1>
      <button onClick={addCountry}>Add Country</button>
      <CountryList
        countries={countries}
        editCountry={editCountry}   
        deleteCountry={deleteCountry}   
        updateCountries={updateCountries}
      />
    </div>
  );
}

export default App;

