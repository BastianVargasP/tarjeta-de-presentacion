import express from 'express';

const router = express.Router();

const nombreCompleto = "Bastián Andrés Vargas Parrao";
const profesion = "Desarrolador Fullstack en formación";
const edad = 30;
const biografia = `Graduado en Desarrollo Frontend con sólidas bases en HTML, CSS, JavaScript y React. Actualmente estoy cursando un bootcamp de FullStack JavaScript.`;

/* GET home page. */
router.get('/', (req, res, next) => {
  res.render('index', {
    title: 'Tarjeta de presentación',
    nombre: nombreCompleto,
    profesion: profesion,
    edad: edad,
    biografia: biografia
  });
});

export default router;
