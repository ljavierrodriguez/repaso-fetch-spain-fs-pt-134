/* 
    Fetch: es una funcion nativa de javascript que se usa para hacer peticiones HTTP (por ejemplo: GET, POST, PUT, DELETE), a servidores o APIs desde el navegador

    ¿Cómo Funciona?
    fetch trabaja como una promesa, lo que significa que es asincrono.

    Estructura Basica

    fetch(url, opciones)
        .then(response => {
            // manejo de la respuesta   
        })
        .catch(error => {
            // manejar errores    
        })

    1. URL (obligatoria): la direccion del recurso a la que se la hace la peticion

        fetch('https://api.example.com/datos')

    2. Opciones (opcional): Es un objeto donde se configura la peticion

        fetch(url, {
            method: 'GET', // tipo de peticion (GET, POST, PUT, DELETE)
            headers: {}, //. cabeceras de la peticion por ejemplo 'Content-Type': 'application/json', 'token': 'valor-del-token'
            body: null // datos a enviar (POST, PUT)
        })

    Tipo de peticion HTTP:

    GET -> obtener datos
    POST -> crear
    PUT -> actualizar
    DELETE -> eliminar

    Estrucuta Mental del Fetch:

    1. A donde voy -> url
    2. Como voy -> method
    3. Que envio -> body
    4. Que recibo -> response


    CRUD -> CREAR, READ, UPDATE, DELETE

    CREAR -> POST
    READ -> GET
    UPDATE -> PUT
    DELETE -> DELETE



*/
// POST
fetch('https://api.example.com/contacto', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer 4hk2h34jkgdjgjjk23g4jg2jk4gkj234gjk23g4jg324g'
    },
    body: JSON.stringify({
        name: 'Luis',
        lastname: 'Rodriguez',
        username: 'lrodriguez',
        password: '123456'
    })
})
    .then((response) => {
        if (!response.ok) throw new Error('Error en la peticion')
        return response.json()
    })
    .then((data) => {
        console.log(data)
    })
    .catch((error) => {
        console.error(error)
    })

// GET
fetch('https://api.example.com/noticias') // GET
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error(error))

// POST Crear un usuario
fetch('https://playground.4geeks.com/todo/users/lrodriguez', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
})

/* 
    Async/await
*/

async function example(){
    try {
        const response = await fetch('https://api.example.com/datos', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })

        if(!response.ok) throw new Error('Error en la peticion')

        const datos = await response.json()
        console.log(datos)

        
    } catch (error) {
        console.error(error)
    }
}