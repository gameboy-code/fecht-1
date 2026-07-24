const btnCargar = document.getElementById('btnCargar');
const Lista = document.getElementById('listaUsuarios');


btnCargar.addEventListener('click', () => {
    // 1. iniciar la petición
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(respuesta => {
            //2. verificar si la respuesta es exitosa
            if (!respuesta.ok) throw new Error('Error en la red');
            //3. convertir la respuesta a JSON
            return respuesta.json();
        })
        .then(datos => {
            //4. Limpiar la lista antes de agregar nuevos elementos
            Lista.innerHTML = '';
            //5. Recorrer los datos y crear elementos HTML
            datos.forEach(usuario => {
                const li = document.createElement('li');
                li.textContent = `${usuario.name}  - Email: (${usuario.email})`;
                Lista.appendChild(li);
            });
        })
        .catch(error => console.error('Hubo un problema :' , error));
});