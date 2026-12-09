import { useState, useEffect } from 'react'
import axios from 'axios'
import Filter from './components/Filter'
import InputForm from './components/InputForm'
import Persons from './components/Persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons').then(response => {
        setPersons(response.data)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    const lowercaseName = newName.toLowerCase()

    if (persons.some(person => person.name.toLowerCase() === lowercaseName)) {
      alert(`${newName} is already added to the phonebook`)
      return
    }

    const contactObject = {
      name: newName,
      number: newNumber,
      id: String(persons.length + 1),
    }
    axios
      .post('http://localhost:3001/persons', contactObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewName('')
        setNewNumber('')
      })
      .catch(error => {
        console.error('Error adding person:', error)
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
        <Persons persons={personsToShow}/>
      </div>
    </div>
  )

}

export default App