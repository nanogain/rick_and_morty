import express from 'express';

const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public'));
//for Express to get values using the POST method
app.use(express.urlencoded({ extended: true }));
//routes
app.get('/', async (req, res) => {
    let api = await fetch(`https://rickandmortyapi.com/api/character/${Math.floor(Math.random() * 800)}`);
    let response = await api.json();
    let imgUrl = response.image;
    let species = response.species;
    let status = response.status;
    let name = response.name;
    let gender = response.gender;
    let type = response.type;
    let origin = response.origin.name;
    res.render("home.ejs", { imgUrl, species, status, name, gender, type, origin });
});

app.get('/forms', async (req, res) => {

    res.render("forms.ejs");
});

app.get('/character', async (req, res) => {
    try {
        let resp = req.query.character;
        let api = await fetch(`https://rickandmortyapi.com/api/character?name=${resp}`);
        let response = await api.json();
        let imgUrl = response.results[0].image;
        let species = response.results[0].species;
        let status = response.results[0].status;
        let name = response.results[0].name;
        let gender = response.results[0].gender;
        let type = response.results[0].type;
        let origin = response.results[0].origin.name;
        res.render("character.ejs", { imgUrl, species, status, name, gender, type, origin });
    } catch (err) {
        if (err instanceof TypeError) {
            res.render("forms.ejs");
        } else {
            console.log();
        }
    }


});

app.get('/location', async (req, res) => {
    try {
        let resp = req.query.location;
        let api = await fetch(`https://rickandmortyapi.com/api/location?name=${resp}`);
        let response = await api.json();
        let dimension = response.results[0].dimension;
        let name = response.results[0].name;
        let creation = response.results[0].created;
        let type = response.results[0].type;
        res.render("location.ejs", { name, dimension, type, creation });
    } catch (err) {
        if (err instanceof TypeError) {
            console.log();
            res.render("forms.ejs");
        } else {
            console.log();
        }
    }


});

app.get('/episode', async (req, res) => {
    try {
        let resp = req.query.episode;
        let api = await fetch(`https://rickandmortyapi.com/api/episode?name=${resp}`);
        let response = await api.json();
        let episode = response.results[0].episode;
        let name = response.results[0].name;
        let creation = response.results[0].created;
        let air_date = response.results[0].air_date;
        res.render("episode.ejs", { name, episode, air_date, creation });
    } catch (err) {
        if (err instanceof TypeError) {
            res.render("forms.ejs");
        } else {
            console.log();
        }
    }


});

app.get('/documentation', async (req, res) => {
    let character = [];
    for (let i = 1; i < 11; i++) {
        let api = await fetch(`https://rickandmortyapi.com/api/character/${i}`);
        if (!api.ok) { continue; }
        let data = await api.json();
        character.push(data.name);
    }
    let location = [];
    for (let i = 1; i < 11; i++) {
        let api = await fetch(`https://rickandmortyapi.com/api/location/${i}`);
        if (!api.ok) { continue; }
        let data = await api.json();
        location.push(data.name);
    }
    let episode = [];
    for (let i = 1; i < 11; i++) {
        let api = await fetch(`https://rickandmortyapi.com/api/episode/${i}`);
        if (!api.ok) { continue; }
        let data = await api.json();
        episode.push(data.name);
    }
    res.render("documentation.ejs", { character, location, episode });
});

app.listen(3000, () => {
    console.log('server started');
});