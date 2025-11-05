import React from "react";
import CityList from "./CityList";


function StateList({ country, countries, updateCountries }) {
  const addState = () => {
    const name = prompt("Enter state name:");
    if (name && name.trim() !== "") {
      const updated = countries.map((c) =>
        c.id === country.id
          ? {
              ...c,
              states: [...c.states, { id: Date.now(), name: name.trim(), cities: [] }],
            }
          : c
      );
      updateCountries(updated);
      alert("State added successfully!");
    }
  };

  const editState = (stateId) => {
    const existingState = country.states.find((s) => s.id === stateId);
    const newName = prompt("Edit state name:", existingState.name);
    if (newName && newName.trim() !== "") {
      if (window.confirm("Are you sure you want to update this state?")) {
        const updated = countries.map((c) =>
          c.id === country.id
            ? {
                ...c,
                states: c.states.map((s) =>
                  s.id === stateId ? { ...s, name: newName.trim() } : s
                ),
              }
            : c
        );
        updateCountries(updated);
        alert("State updated successfully!");
      }
    }
  };

  const deleteState = (stateId) => {
    if (window.confirm("Delete this state and its cities?")) {
      const updated = countries.map((c) =>
        c.id === country.id
          ? { ...c, states: c.states.filter((s) => s.id !== stateId) }
          : c
      );
      updateCountries(updated);
      alert("State deleted successfully!");
    }
  };

  return (
    <div className="state-container">
      <h4>States of {country.name}</h4>
      <button className="add-btn" onClick={addState}>Add State</button>

      {country.states.length === 0 ? (
        <p>No states yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>State Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {country.states.map((state) => (
              <tr key={state.id}>
                <td>{state.name}</td>
                <td>
                  <button className="edit-btn" onClick={() => editState(state.id)}>Edit</button>&nbsp;&nbsp;
                  <button className="delete-btn" onClick={() => deleteState(state.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {country.states.map((state) => (
        <CityList
          key={state.id}
          state={state}
          country={country}
          countries={countries}
          updateCountries={updateCountries}
        />
      ))}
    </div>
  );
}

export default StateList;
