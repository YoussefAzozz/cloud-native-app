

import express from 'express';
import bootstrap from './Src/index.Router.js';

const app = express();
const port = 5000;


bootstrap(app,express);

app.listen(port, () => console.log(`Server is listening on ${port}`));
