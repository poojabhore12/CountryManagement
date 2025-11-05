import React from "react";
import StateList from "./StateList";

function CountryList({ countries, updateCountries }) {
  const editCountry = (countryId) => {
    const existingCountry = countries.find((c) => c.id === countryId);
    const newName = prompt("Edit country name:", existingCountry.name);
    if (newName && newName.trim() !== "") {
      if (window.confirm("Are you sure you want to update this country?")) {
        const updated = countries.map((c) =>
          c.id === countryId ? { ...c, name: newName.trim() } : c
        );
        updateCountries(updated);
        alert("Country updated successfully!");
      }
    }
  };

  const deleteCountry = (countryId) => {
    if (window.confirm("Delete this country and all its states/cities?")) {
      const updated = countries.filter((c) => c.id !== countryId);
      updateCountries(updated);
      alert("Country deleted successfully!");
    }
  };

  return (
    <div className="country-container">
      {countries.length === 0 ? (
        <p>No countries added yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Country Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {countries.map((country) => (
              <tr key={country.id}>
                <td>{country.name}</td>
                <td>
                  <button className="edit-btn" onClick={() => editCountry(country.id)}>Edit</button>&nbsp;&nbsp;
                  <button className="delete-btn" onClick={() => deleteCountry(country.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {countries.map((country) => (
        <StateList
          key={country.id}
          country={country}
          countries={countries}
          updateCountries={updateCountries}
        />
      ))}
    </div>
  );
}

export default CountryList;
