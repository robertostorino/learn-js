function funcionExportada (){
    console.log("Ejecutando la función exportada");
}

// Un objeto
let configuracionesGlobales = {
    idioma: 'ESP',
    logueado: false
}

export default function funcionPrincipal (){
    console.log("Ejecutando función principal");
}

export {funcionExportada, configuracionesGlobales}