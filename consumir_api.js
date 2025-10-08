async function cargarUsuarios() {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!respuesta.ok) throw new Error('Error al obtener datos');

    const usuarios = await respuesta.json();
    const tabla = document.getElementById('tabla');

    usuarios.forEach(u => {
      tabla.innerHTML += `
        <tr>
          <td>${u.id}</td>
          <td>${u.name}</td>
          <td>${u.email}</td>
        </tr>
      `;
    });

  } catch (error) {
    document.getElementById('error').textContent = 'No se pudieron cargar los usuarios.';
    console.error(error);
  }
}

cargarUsuarios();