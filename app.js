const express = require('express');
const path = require('node:path');
const logger = require('./middleware/logger');
const routes = require('./routes/store');
const { notFound } = require('./controllers/store');

const app = express();
app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(routes);
app.use(notFound);

if (require.main === module) {
  app.listen(3000, () => console.log('K-Vault running at http://localhost:3000'));
}

module.exports = app;
