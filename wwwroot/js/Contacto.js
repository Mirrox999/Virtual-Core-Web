// para ingresar a emailjs usar los siguientes datos al igual que al correo en el que se envian
// virtuaicore4@gmail.com
// Pollito999.

function enviar(){
  emailjs.init('avG7sb4leTJ0uEZm8')

  console.log("voy a enviar documento")
  var nombre=document.getElementById('nombre').value
  var apellido =document.getElementById('apellido').value
  var email =document.getElementById('email').value
  var telefono =document.getElementById('telefono').value
  var mensaje =document.getElementById('mensaje').value

  var a = email.indexOf("@");
  var a= email.indexOf(".")
    console.log(a);
    
    if(a == -1){
      swal({
        title: "Error",
        text: "Por favor ingrese un email Valido",
        icon: "error",
        button: "Aceptar",
      });
    }
    else{
      console.log("este es el nombre", nombre, "este es el apellido", apellido,"este es el email", email, " este es el telefono", telefono,  "este es el mensaje", mensaje)
      if (nombre == "") {
        nombre = apellido;
      } 
      else {
        var nombre = nombre + " ";
        var nombre = nombre + apellido ;
      }
      console.log("el nombre completo es ",nombre)
      enviando(nombre, email, telefono, mensaje)
      }

}
function enviando( nombre, email, telefono,  mensaje){
  // condiciones para email y mensaje
    if (nombre == "") {
        swal({
            title: "Error",
            text: "no proporcionó un nombre",
            icon: "error",
            button: "Aceptar",
        });
    }
    else {
        if (email == "@") {
            swal({
                title: "Error",
                text: "Por favor ingrese un email",
                icon: "error",
                button: "Aceptar",
            });
        }
        if (telefono == "") {
            swal({
                title: "Error",
                text: "no proporcionó numero",
                icon: "error",
                button: "Aceptar",
            });
        }
        else if (mensaje == "") {
            swal({
                title: "Error",
                text: "Por favor ingrese un mensaje",
                icon: "error",
                button: "Aceptar",
            });
        }
        else{
            emailjs.send("service_lh902c4","template_wjn9mhl",{
            nombre: nombre,
            email: email,
            telefono: telefono,
            mensaje: mensaje,
            });
    
            swal({
                title: "Muy bien",
                text: "El mensaje ha sido enviado satisfactoriamente",
                icon: "success",
                button: "Aceptar",
            }).then(function () {
                location.reload();
            });

            console.log("acabo de enviar el mensaje")
        }
    }
}

