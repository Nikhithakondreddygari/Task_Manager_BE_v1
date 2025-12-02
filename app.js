require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const YAML = require('yamljs');
const swaggerUi = require('swagger-ui-express');
const routes = require('./routes');
const { sequelize } = require('./utils/db');

const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "http://localhost:5173",
    methods: "GET,POST,PUT,PATCH,DELETE",
    credentials: true
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Swagger
try {
	const swaggerDocument = YAML.load('./swagger.yaml');
	app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (err) {
	console.warn('Swagger load failed', err.message);
}

app.use('/api', routes);

app.get('/', (req, res) => res.json({ ok: true, message: 'Task Manager API' }));

async function start() {
	try {
		await sequelize.authenticate();
		console.log('Database connection established.');
		// For safety we don't alter schema automatically here.
		// If you want to sync models in development uncomment the following:
		// await sequelize.sync({ alter: false });

		app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
	} catch (err) {
		console.error('Unable to start server:', err);
		process.exit(1);
	}
}

start();
