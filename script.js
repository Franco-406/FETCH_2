const nuevoPost = {
    title: 'Nuevo Post',
    body: 'Este es el contenido del nuevo post Enviado Con Fetch',
    userId: 1
}

fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(nuevoPost),
    headers: {
        'content-type': 'application/json; charset=UTF-8',
    },

})

    .then(response => response.json())
    .then(json => {
        console.log('Respuesta Del Servidor', json);
        alert('Post Enviado Con Exito (simulado)');
    });