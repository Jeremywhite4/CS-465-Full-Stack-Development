/* GET travel page */
const travelList = (req, res) => {
  res.render('travel', { title: 'Travlr Getaways' });
};

module.exports = {
  travelList
};
