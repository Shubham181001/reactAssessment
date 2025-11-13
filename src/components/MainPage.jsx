import React, { useState, Fragment } from "react";

export default function MainPage({ people, searchedName, setFavourite }) {
  const [selectedId, setSelectedId] = useState(null);

  function handleClick(person) {
    setSelectedId((prev) => (prev === person.id ? null : person.id));
  }

  return (
    <main>
      <ul>
        {people.map(
          (person) =>
            person.name.toLowerCase().includes(searchedName.toLowerCase()) && (
              <Fragment key={person.id}>
                <li
                  onClick={() => handleClick(person)}
                  className="flex justify-evenly gap-2 mt-2 rounded-sm border-2 text-gray-500 border-none text-center cursor-pointer"
                >
                  {person.name} {person.role} {person.location}
                </li>

                {selectedId === person.id && (
                  <li className="mt-1 mb-2" key={person.id + "-card"}>
                    <PeopleCard setFavourite={setFavourite} person={person} />
                  </li>
                )}
              </Fragment>
            )
        )}
      </ul>
    </main>
  );
}


function PeopleCard({ person, setFavourite }) {
    function handleClick(id){
        setFavourite((prev) => [...prev, id]);
    }
  return (
    <div className="flex flex-col items-center p-2 text-sm rounded-md bg-gray-50 shadow-sm">
      <h2 className="font-semibold">{person.name}</h2>
      <p className="text-xs">{person.role}</p>
      <p className="text-xs">{person.location}</p>
      <p className="cursor-pointer" onClick={() => handleClick(person.id)}>⭐</p>
    </div>
  );
}