
const send = () => {
    let msg = document.getElementById('mensaje-input').value;
    
    console.log('Enviando mensaje:', msg);

    document.getElementById('historial').innerHTML += `
        <div class="mensaje lado-derecho">${msg}</div>
    `;

    document.getElementById('mensaje-input').value = '';
}

export default send;