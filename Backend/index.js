const port = 3100;

const express = require('express');
const cors = require('cors');

const app = express();
const firebase = require('./firebaseConfig');
const login = require('./login-component');
const tenant = require('./tenantOperation');
const bodyparser = require('body-parser');

app.use(bodyparser.json());
app.use(cors({
  origin: 'http://localhost:4000',
  credentials: true
}));


app.post('/loginData', login.loginUserId);
app.post('/getTypeResponse', login.getTypeResponse);
app.post('/tenantData', login.postTenant);
app.post('/tenantRegisterFormData', tenant.registerTenant);


app.listen(port, () => {
  console.log(port);
});
