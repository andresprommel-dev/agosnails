/* =====================================================================
   DATOS DE RESPALDO
   ---------------------------------------------------------------------
   Los datos "de verdad" se editan en la planilla de Google Sheets.
   Este archivo solo se usa si la planilla no se puede leer (sin internet,
   planilla no compartida, etc.), para que la web nunca quede vacía.
   Conviene actualizarlo de vez en cuando con lo mismo que tiene la planilla.
   ===================================================================== */

const DATOS_RESPALDO = {
  servicios: [
    { categoria: "Manicura · manos", nombre: "Semipermanente", detalle: "Diseño liso", descripcion: "Color duradero y brillo impecable por semanas.", precio: "$18 mil" },
    { categoria: "Manicura · manos", nombre: "Soft gel (tips)", detalle: "Full diseño", descripcion: "Largo y forma con tips, terminación natural y resistente.", precio: "$24 mil" },
    { categoria: "Manicura · manos", nombre: "Extensión de uñas en gel", detalle: "Largo y forma a tu gusto", descripcion: "Construidas en gel, para lucir uñas largas y fuertes.", precio: "$26 mil" },
    { categoria: "Manicura · manos", nombre: "Tratamiento de uñas naturales", detalle: "Onicofagia o crecimiento irregular", descripcion: "Tratamiento y seguimiento para que tus uñas crezcan sanas y parejas.", precio: "$21 mil" },
    { categoria: "Manicura · manos", nombre: "Strass o diseño", detalle: "Extra, se suma a cualquier servicio", descripcion: "Piedras, dorados y detalles.", precio: "$3 mil" },
    { categoria: "Manicura · manos", nombre: "Diseño a mano alzada", detalle: "Extra, se suma a cualquier servicio", descripcion: "Dibujos, figuras 3D y lo que imagines.", precio: "$3 mil" },
    { categoria: "Pedicuría · pies", nombre: "", descripcion: "Los precios de pies son distintos porque se usan productos específicos.", detalle: "", precio: "" },
    { categoria: "Pedicuría · pies", nombre: "Semipermanente", detalle: "Diseño liso", descripcion: "Color parejo y duradero.", precio: "$20 mil" },
    { categoria: "Pedicuría · pies", nombre: "Semipermanente full diseño", detalle: "Full diseño", descripcion: "Con diseños, strass o detalles.", precio: "$22 mil" },
    { categoria: "Pedicuría · pies", nombre: "Soft gel (tips de pies)", detalle: "Full diseño", descripcion: "Largo y forma con tips, full diseño.", precio: "$28 mil" },
    { categoria: "Pedicuría · pies", nombre: "Tratamiento de uñas encarnadas", detalle: "Con aviso previo", descripcion: "Por la delicadeza de la salud de la uña, lo evaluamos antes.", precio: "Consultar" },
  ],

  // ⚠ Opiniones DE EJEMPLO: reemplazar por reseñas reales
  opiniones: [
    { nombre: "Clienta de ejemplo 1", servicio: "Soft gel full diseño", estrellas: 5, comentario: "Me encantó el diseño, súper prolijo y me duró un montón. ¡Agos es una genia!" },
    { nombre: "Clienta de ejemplo 2", servicio: "Semipermanente", estrellas: 5, comentario: "Muy cómodo que venga a domicilio. Puntual, atenta y las uñas quedaron hermosas." },
    { nombre: "Clienta de ejemplo 3", servicio: "Extensiones de gel", estrellas: 5, comentario: "Le llevé una foto de lo que quería y quedó igual o mejor. Ya saqué el próximo turno." },
  ],

  galeria: [
    { foto: "trabajo1.jpg", descripcion: "Nail art con diseños en blanco y negro" },
    { foto: "trabajo2.jpg", descripcion: "Diseño marmolado lila con dorado" },
    { foto: "trabajo3.jpg", descripcion: "Uñas rojas con diseño de corazones" },
    { foto: "trabajo4.jpg", descripcion: "Esmaltado efecto perla" },
    { foto: "trabajo5.jpg", descripcion: "Uñas bordó con estrellas doradas" },
    { foto: "trabajo6.jpg", descripcion: "Nail art verde, dorado y mariposa" },
  ],

  datos: {
    whatsapp: "5493704641958",
    mensaje_whatsapp: "Hola Agos! Quiero consultar por un turno 💅",
    link_reservas: "https://cal.com/agostina-sosa-nck3qb",
    link_resenas_google: "",
    instagram: "agostinasosa_ok",
    email: "agostinasosa678@gmail.com",
    zona: "Formosa, Argentina · En el estudio y a domicilio",
    horarios: "Todos los días: 8:00 a 22:00 hs",
  },
};
