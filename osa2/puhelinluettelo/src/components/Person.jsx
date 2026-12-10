const Person = ({ persons, deletePerson }) => (
  <ul>
    {persons.map(person => (
      <li key={person.id}>
        {person.name} {person.number}
        <button type="button" onClick={() => deletePerson(person)}>delete</button>
      </li>
    ))}
  </ul>
)

export default Person