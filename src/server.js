// const express = require('express');
// const cors = require('cors');
// const routes = require('./routes');
// const errorHandler = require('./middlewares/errorMiddleware');

// const app = express();

// app.use(cors());
// app.use(express.json());

// // API Routes
// app.use('/api', routes);

// // 404 Handler
// app.use((req, res, next) => {
//   res.status(404).json({ error: 'Endpoint not found' });
// });

// // Global Error Handler
// app.use(errorHandler);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Finance Dashboard API is running on http://localhost:${PORT}`);
//   console.log(`-> Use header 'x-user-id: 1' to authenticate as the Super Admin.`);
// });




// const express = require('express');
// const cors = require('cors');
// const rateLimit = require('express-rate-limit');
// const routes = require('./routes');
// const errorHandler = require('./middlewares/errorMiddleware');

// const app = express();

// // Rate Limiting to prevent API abuse
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // Limit each IP to 100 requests per window
//   message: { error: 'Too many requests from this IP, please try again later.' }
// });

// app.use(limiter);
// app.use(cors());
// app.use(express.json());

// // API Routes
// app.use('/api', routes);

// // 404 Handler
// app.use((req, res, next) => {
//   res.status(404).json({ error: 'Endpoint not found' });
// });

// // Global Error Handler
// app.use(errorHandler);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Finance Dashboard API is running on http://localhost:${PORT}`);
//   console.log(`-> Use header 'x-user-id: 1' to authenticate as the Super Admin.`);
// });

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorMiddleware');

// --- ADD THESE IMPORTS ---
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');
const swaggerDocument = YAML.load(path.join(__dirname, 'swagger.yaml'));
// -------------------------

const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Too many requests from this IP, please try again later.' }
});

app.use(limiter);
app.use(cors());
app.use(express.json());

// --- ADD THIS ROUTE FOR DOCUMENTATION ---
// This serves the UI at http://localhost:3000/api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// ----------------------------------------

// API Routes
app.use('/api', routes);

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Finance Dashboard API is running on http://localhost:${PORT}`);
  // Updated console log to show the docs URL
  console.log(`-> Documentation available at http://localhost:${PORT}/api-docs`);
  console.log(`-> Use header 'x-user-id: 1' to authenticate as the Super Admin.`);
});