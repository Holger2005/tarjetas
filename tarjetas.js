function crearTarjetas(){
    let cmpdesde = document.getElementById("txtDesde")
    let desde = cmpdesde.value;
    let intDesde = parseInt(desde);

    let cmpHasta = document.getElementById("txtHasta")
    let hasta = cmpHasta.value;
    let intHasta = parseInt(hasta);

    let cmpSalto = document.getElementById("txtSalto")
    let salto = cmpSalto.value;
    let intSalto = parseInt(salto);

    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas");

    for(let i = intDesde ; i<= intHasta; i = i + intSalto){
        contenido = contenido + "<div class='item'>" + i +"</div>"
        divTarjetas.innerHTML = contenido;
    }
}