import express from 'express';
import { logger } from './src/middleware/logger.js';
import { loadData } from './src/storage.js';
import usersRouter from './src/routes/usersRoutes.js';

const PORT = 3000;
await loadData();

const app = express();

app.use(express.json());

app.get('/:name', logger, (req, res) => {
  //http://localhost:3000/Rodrigo?isAdmin=true
  if (req.query.isAdmin === 'true') {
    res.end(`Welcome Admin ${req.params.name} to your API`);
  }
  else {
    res.end(`Welcome ${req.params.name}`);
  }
});

app.use('/api', usersRouter);

app.get('/saludo/:name',logger,(req,res)=>{
  const { name }= req.params;
  res.json({mensaje:`Hola ${name}`});
});

app.get('/api/edad', logger, (req, res) => {
    const anioNacimiento = parseInt(req.query.anioNacimiento); // <-- CAMBIO AQUÍ
    const actual = new Date().getFullYear();

    if (!anioNacimiento || anioNacimiento >= actual) {
        return res.status(400).json({ mensaje: 'Año invalido' });
    }

    const edad = actual - anioNacimiento;
    res.json({ anioNacimiento, edad });
});

app.get('/suma/:a/:b', logger,(req,res)=>{
 const {a,b}=req.params;
 const suma = Number(a) + Number(b);

 if(isNaN(suma)){
  return res.status(400).json({mensaje: 'Parametros invalidos'});
 }
 res.json({suma});
});

app.get('/perfil/:usuario', logger, (req, res) => {
    const { usuario } = req.params; 
    const { lang } = req.query;     

    let mensaje = `Welcome ${usuario}`;
    if (lang === 'es') {
        mensaje = `Bienvenido ${usuario} a tu perfil`;
    }
    if (lang === 'fr') {
        mensaje = `Bienvenu ${usuario} a votre profil`;
    }
    res.json({ mensaje, language: lang || 'default' });
});

app.get('/api/buscar/', logger, (req, res) =>{
  const {producto,categoria}=req.query;
  if(!producto || !categoria){
    return res.status(400).json({mensaje:'Faltan parametros'});
  }
  res.json({
    busqueda:producto,
    categoria,
    mensaje: 'Busqueda ${producto} en la categoaira ${categoria} fue realizada con exito'
  });
});


app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});