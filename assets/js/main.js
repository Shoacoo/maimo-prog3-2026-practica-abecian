/*
Ejercicios

Consejos:
1. Para mostrar el resultado de cada ejercicio, escribí un console.log con el formato: console.log('Ex 1.', valor o función).
2. Investigá un poco sobre el uso de reduce.
3. Creá un archivo js llamado utils.js y colocá allí todas las funciones auxiliares. (Ej. 10 y 14)

1) Importar el array songs usando módulos.

2. Usar la función map para crear un nuevo array con el título de cada canción en letras mayúsculas.

3. Usar la función filter para crear un nuevo array con todas las canciones lanzadas antes de 1975.

4. Usar destructuring para crear una variable que almacene el título de la primera canción del array.

5. Usar la función find para obtener el objeto que representa la canción "Hotel California".

6. Usar el operador rest para crear una función que reciba cualquier cantidad de argumentos y devuelva su suma. (Consejo: usar reduce)

7. Usar la función map y template literals para crear un nuevo array con strings en el formato "Título - Artista (Año)" para cada canción.

8. Usar destructuring y la función filter para crear un nuevo array con los títulos de todas las canciones de The Beatles.

9. Usar arrow functions y la función reduce para calcular la cantidad total de años entre las fechas de lanzamiento de todas las canciones. (Consejo: usar reduce)

10. Crear un módulo que exporte una función para calcular el promedio del año de lanzamiento de las canciones del array de entrada. (Consejo: usar reduce)

11. Usar la función find para obtener el objeto que representa la canción con el título más largo.

12. Usar destructuring y template literals para mostrar en consola el título, artista y año del primer elemento del array.

13. Usar el operador rest para crear un nuevo array sin el primer elemento.

14. Importar la función filter() desde un módulo utils.js y usarla para crear un nuevo array con todas las canciones que tengan "Love" en el título.

15. Usar el método every() para verificar si todas las canciones tienen títulos de 5 o más caracteres.

16. Usar el método some() para verificar si hay alguna canción de los años 80.

17. Usar un template literal para crear un string que diga "The Beatles lanzó Let It Be en 1970."

18. Usar el método map() para crear un nuevo array solo con los nombres de los artistas.

19. Crear una función llamada randomSong que devuelva una canción del array songs de forma aleatoria. Mostrar en consola la llamada a esta función 3 veces.

20. Escribir tu propia función usando al menos 3 conceptos.

21. Generar una canción tomando un artista random, un año random y un título random.

22. Mostrar el mensaje 'El clima en [ciudad] es de [temperatura] [unidad]'

const clima = {
  ciudad: "buenos Aires",
  temperatura: 30,
  unidad: "Grados Centígrados",
};

const mostrarClima = () => {}


*/


// 1) Importar el array songs usando módulos.

import songs from './songs.js'

console.log (songs)

// 2. Usar la función map para crear un nuevo array con el título de cada canción en letras mayúsculas.

const songTitle = songs.map(song => song.title.toUpperCase());

console.log (songTitle)

// 3. Usar la función filter para crear un nuevo array con todas las canciones lanzadas antes de 1975.


const earlySongs = songs.filter (song => song.year <= 1975);

console.log (earlySongs)

//4.  Usar destructuring para crear una variable que almacene el título de la primera canción del array.

 const {title} = songs [0]  

console.log (title)

//5. Usar la función find para obtener el objeto que representa la canción "Hotel California".

const findSong = songs.find ( song => song.title === 'Hotel California');

console.log (findSong)

// 6. Usar el operador rest para crear una función que reciba cualquier cantidad de argumentos y devuelva su suma. (Consejo: usar reduce)

// 7. Usar la función map y template literals para crear un nuevo array con strings en el formato "Título - Artista (Año)" para cada canción.

const newArray = songs.map ( song => `${song.title} - ${song.artist}: ${song.year} `)

console.log (newArray)

// 8. Usar destructuring y la función filter para crear un nuevo array con los títulos de todas las canciones de The Beatles

const beatlesSongs = songs.filter ((song) =>{

  const {artist} = song
  return artist === 'The Beatles'

}).map (song => song.title)

console.log (beatlesSongs)

// 9. Usar arrow functions y la función reduce para calcular la cantidad total de años entre las fechas de lanzamiento de todas las canciones. (Consejo: usar reduce)

const average = songs.reduce ((acumulador, total) => acumulador + total.year,0) / songs.length

console.log (average)

// 10. Crear un módulo que exporte una función para calcular el promedio del año de lanzamiento de las canciones del array de entrada. (Consejo: usar reduce)


// 11. Usar la función find para obtener el objeto que representa la canción con el título más largo.

const longName = songs.find (song => song.title )

// 12. Usar destructuring y template literals para mostrar en consola el título, artista y año del primer elemento del array.

/* const {tittle, artist, year} = songs[0]

const firstSong = `${title} - ${artist} (${year})`;

console.log (firstSong) */
 

// 13. Usar el operador rest para crear un nuevo array sin el primer elemento.


// 14. Importar la función filter() desde un módulo utils.js y usarla para crear un nuevo array con todas las canciones que tengan "Love" en el título.

// 15. Usar el método every() para verificar si todas las canciones tienen títulos de 5 o más caracteres.

const allLongTitles = songs.every(song => song.title.length >= 5);

console.log(allLongTitles);

// 16. Usar el método some() para verificar si hay alguna canción de los años 80.

const eightySongs = songs.some (song => song.year >= 1980 && song.year <= 1989);

console.log (eightySongs)

// 17. Usar un template literal para crear un string que diga "The Beatles lanzó Let It Be en 1970."

/* const { tittle, artist, year } = songs.find( song => song.title === "Let it Be")

const frase = `${artist} lanzó ${title} en ${year}.`;

console.log (frase) */  // NO SE PORQUE ESTE NO FUNCIONA Y ABAJO SI

const { tittle, artist, year } = songs.find( song => song.title === "Let It Be")

const frase = `${artist} lanzó ${title} en ${year}.`;

console.log(frase);

// 18. Usar el método map() para crear un nuevo array solo con los nombres de los artistas.

const artistNames = songs.map (song => song.artist)

console.log (artistNames)

// 19. Crear una función llamada randomSong que devuelva una canción del array songs de forma aleatoria. Mostrar en consola la llamada a esta función 3 veces.


for (let i = 0; i <3; i ++){

const randomNumber = Math.floor(Math.random() * songs.length);
const randomSong = songs[randomNumber]

  console.log(randomSong)
}

// 20. Escribir tu propia función usando al menos 3 conceptos.


// 21. Generar una canción tomando un artista random, un año random y un título random.



// 22. Mostrar el mensaje 'El clima en [ciudad] es de [temperatura] [unidad]'

const clima = {
  ciudad: "buenos Aires",
  temperatura: 30,
  unidad: "Grados Centígrados",
};

const mostrarClima = () => {  
  return `El clima en ${clima.ciudad} es de ${clima.temperatura} ${clima.unidad}`;
}

console.log (mostrarClima())