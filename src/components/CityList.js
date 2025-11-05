import React from "react";

function CityList({ state, country, countries, updateCountries }) {
  const addCity = () => {
    const name = prompt("Enter city name:");
    if (name && name.trim() !== "") {
      const updated = countries.map((c) =>
        c.id === country.id
          ? {
              ...c,
              states: c.states.map((s) =>
                s.id === state.id
                  ? { ...s, cities: [...s.cities, { id: Date.now(), name: name.trim() }] }
                  : s
              ),
            }
          : c
      );
      updateCountries(updated);
      alert("City added successfully!");
    }
  };

  const editCity = (cityId) => {
    const existingCity = state.cities.find((city) => city.id === cityId);
    const newName = prompt("Edit city name:", existingCity.name);
    if (newName && newName.trim() !== "") {
      if (window.confirm("Are you sure you want to update this city?")) {
        const updated = countries.map((c) =>
          c.id === country.id
            ? {
                ...c,
                states: c.states.map((s) =>
                  s.id === state.id
                    ? {
                        ...s,
                        cities: s.cities.map((city) =>
                          city.id === cityId ? { ...city, name: newName.trim() } : city
                        ),
                      }
                    : s
                ),
              }
            : c
        );
        updateCountries(updated);
        alert("City updated successfully!");
      }
    }
  };

  const deleteCity = (cityId) => {
    if (window.confirm("Delete this city?")) {
      const updated = countries.map((c) =>
        c.id === country.id
          ? {
              ...c,
              states: c.states.map((s) =>
                s.id === state.id
                  ? { ...s, cities: s.cities.filter((city) => city.id !== cityId) }
                  : s
              ),
            }
          : c
      );
      updateCountries(updated);
      alert("City deleted successfully!");
    }
  };

  return (
    <div className="city-container">
      <h5>Cities in {state.name}</h5>
      <button className="add-btn" onClick={addCity}>Add City</button>

      {state.cities.length === 0 ? (
        <p>No cities yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>City Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.cities.map((city) => (
              <tr key={city.id}>
                <td>{city.name}</td>
                <td>
                  <button className="edit-btn" onClick={() => editCity(city.id)}>Edit</button>&nbsp;&nbsp;
                  <button className="delete-btn" onClick={() => deleteCity(city.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CityList;
