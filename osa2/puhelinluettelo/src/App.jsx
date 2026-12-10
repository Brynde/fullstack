import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import InputForm from './components/InputForm'
import Person from './components/Person'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    personService
      .getAll()
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const editPerson = (person) => {
    const updatedPerson = { ...person, number: newNumber }

    personService
      .update(person.id, updatedPerson)
      .then(response => {
        setPersons(persons.map(p => p.id === person.id ? response.data : p))
        setNewName('')
        setNewNumber('')
      })
      .catch(error => {
        console.error('Error updating person:', error)
      })
  }

  const addPerson = (event) => {
    event.preventDefault()

    const lowercaseName = newName.toLowerCase()

    if (persons.some(person => person.name.toLowerCase() === lowercaseName)) {
      if (!window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        return
      }
      editPerson(persons.find(person => person.name.toLowerCase() === lowercaseName))
      return
    }

    const contactObject = {
      name: newName,
      number: newNumber,
      id: String(persons.length + 1),
    }

    personService
      .create(contactObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewName('')
        setNewNumber('')
      })
      .catch(error => {
        console.error('Error adding person:', error)
      })
  }

  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name} ?`)) {
      return
    }

    personService
      .remove(person.id)
      .then(() => {
        setPersons(persons.filter(p => p.id !== person.id))
      })
      .catch(error => {
        console.error('Error deleting person:', error)
      })
  }

  const handleNameChange = (event) => {setNewName(event.target.value)}
  const handleNumberChange = (event) => {setNewNumber(event.target.value)}
  const handleFilterChange = (event) => setFilter(event.target.value)

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>
        <Filter filter={filter} handleFilterChange={handleFilterChange} />
      <h3>Add a new</h3>
        <InputForm
          newName={newName}
          newNumber={newNumber}
          handleNameChange={handleNameChange}
          handleNumberChange={handleNumberChange}
          addPerson={addPerson}
        />
      <h2>Numbers</h2>
      <div>
        <Person persons={personsToShow} deletePerson={deletePerson}/>
      </div>
    </div>
  )

}

export default App