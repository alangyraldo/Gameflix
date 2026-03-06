document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;

    if(usuario === "" || password === ""){
        alert("Por favor, completa todos los campos");
        return;
    }

    console.log("Usuario:", usuario);
    console.log("Contraseña:", password);

    alert("Inicio de sesión exitoso ✅");

    this.reset();
});
