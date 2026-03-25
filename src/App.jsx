import { useEffect, useState } from 'react'

const App = () => {

  const [personaje, setPersonajes] = useState(null)
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    obtenerPersonajes()
    obtenerTareas()
  }, [])

  async function obtenerPersonajes(){
      try {

        const response = await fetch('https://rickandmortyapi.com/api/character')

        if(!response.ok) throw new Error('Ha ocurrido un error en la peticion')

        const datos = await response.json()

        console.log(datos)

        setPersonajes(datos?.results)
        
      } catch (error) {
          console.error(error)
      }
  }

  const obtenerTareas = async () => {
    try {
        const response = await fetch('https://playground.4geeks.com/todo/users/lrodriguez')
        if(!response.ok) throw new Error('Ha ocurrido un error en la peticion')
        const datos = await response.json()
        setTasks(datos?.todos)
    } catch (error) {
        console.error(error)
    }
  }

  return (
    <div>
      {
        !!personaje && personaje.map((personaje) => (
            <p key={personaje.id}>{personaje.name}</p>
        ))
      }
    </div>
  )
}

export default App