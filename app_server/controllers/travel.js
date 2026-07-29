const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

// var fs = require('fs');
// var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/* GET travel page */
const travelList = async (req, res) => {
  await fetch(tripsEndpoint, options)
    .then(res => res.json())
    .then(json => {
      // console.log(json);
      if (!Array.isArray(json)) {
        return res.status(500).send('API did not return an array');
      }
      if (json.length === 0) {
        return res.status(404).send('No trips found in database');
      }
      res.render('travel', { title: 'Travlr Getaways', trips: json });
    })
    .catch(err => res.status(500).send(err.message));
};

module.exports = {
  travelList
};
