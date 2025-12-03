var express = require('express');
var router = express.Router();
var dataService = require('../data/dataService');

router.get('/', function(req, res, next) {
  const pokemons = dataService.findAllPokemons();
  const tipos = dataService.findAllPokemonTypes();
  
  res.render('index', { 
      pokemons: pokemons, 
      tipos: tipos,
      titulo: "" 
  });
});

router.get('/tipo/:nombre', function(req, res, next) {
    const tipo = req.params.nombre;
    const pokemons = dataService.findAllPokemonsByType(tipo);
    const tipos = dataService.findAllPokemonTypes();

    res.render('index', { 
        pokemons: pokemons, 
        tipos: tipos,
        titulo: `` 
    });
});

router.get('/pokemon/:id', function(req, res, next) {
  const id = req.params.id;
  const pokemon = dataService.findPokemonById(id);
  const tipos = dataService.findAllPokemonTypes();

  if(pokemon) {
    res.render('pokemon', { 
        pokemon: pokemon, 
        tipos: tipos 
    });
  } else {
    res.status(404).render('error', {message: "Pokémon no encontrado"});
  }
});

module.exports = router;