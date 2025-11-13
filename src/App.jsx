import { useState } from "react";
import MainPage from "./components/MainPage";
import { people as initialPeople } from "./lib/data";

function App() {
  const [searchedName, setSearchedName] = useState("");
  const [peopleList, setPeopleList] = useState(initialPeople);
  const [favourite, setFavourite] = useState([]);
  const [favouritePeopleList, setFavouritePeopleList] = useState([]);

  function handleChange(e) {
    setSearchedName(e.target.value);
  }

  function handleSorting(e) {
    const val = e.target.value;
    const sorted = [...peopleList].sort((a, b) => {
      if (val === "Name(a-z)") {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
    setPeopleList(sorted);
  }

  function handleFavourite() {
    const favPeople = initialPeople.filter((person) =>
      favourite.includes(person.id)
    );
    setFavouritePeopleList(favPeople);
  }

  return (
    <>
      <nav className="flex justify-around ">
        <div>
          <label htmlFor="">Name: </label>
          <select onChange={handleSorting} name="" id="Name">
            <option value="Name(a-z)">Name(a - z)</option>
            <option value="Name(z-a)">Name(z - a)</option>
          </select>
        </div>
        <input
          type="text"
          value={searchedName}
          onChange={handleChange}
          placeholder="Enter the employee name role or location"
        />
        <button onClick={handleFavourite}>Favourite Employees</button>
      </nav>
      <main>
        <MainPage people={peopleList} setFavourite={setFavourite} searchedName={searchedName} />
        {favouritePeopleList.length > 0 && (
        <section className="mt-4">
          <h2>Favourite Employee List</h2>
          {favouritePeopleList.map((person) => (
            <div
              key={person.id}
              className="flex flex-col items-center p-2 text-sm rounded-md bg-gray-50 shadow-sm m-2"
            >
              <h2>{person.name}</h2>
            </div>
          ))}
        </section>
      )}
      </main>

      
    </>
  );
}

export default App;
