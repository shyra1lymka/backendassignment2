const fs = require('node:fs');
const path = require('node:path');
const views = path.join(__dirname, '..', 'views');
const messagesFile = path.join(__dirname, '..', 'data', 'messages.json');

exports.home = (req, res) => res.sendFile(path.join(views, 'index.html'));
exports.about = (req, res) => res.sendFile(path.join(views, 'about.html'));
exports.contact = (req, res) => res.sendFile(path.join(views, 'contact.html'));
exports.notFound = (req, res) => res.status(404).sendFile(path.join(views, '404.html'));

function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

exports.search = (req, res) => {
  const q = req.query.q;
  if (!hasText(q)) {
    return res.status(400).send('Enter an artist or album name.');
  }
  res.type('text').send('Album search: ' + q.trim());
};

exports.item = (req, res) => {
  res.type('text').send('Album ID: ' + req.params.id);
};

exports.saveMessage = (req, res) => {
  const { name, email, message } = req.body || {};
  if (![name, email, message].every(hasText)) {
    return res.status(400).send('Name, email and message are required.');
  }

  const messages = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  messages.push({ name: name.trim(), email: email.trim(), message: message.trim() });
  fs.writeFileSync(messagesFile + '.tmp', JSON.stringify(messages, null, 2));
  fs.renameSync(messagesFile + '.tmp', messagesFile);
  res.status(201).send('Thank you! Your message has been saved.');
};
