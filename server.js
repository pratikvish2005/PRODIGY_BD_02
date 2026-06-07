const express = require('express');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

const users = [];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateUserInput(body, { allowPartial = false } = {}) {
  const errors = [];

  if (!allowPartial) {
    if (typeof body.name !== 'string' || body.name.trim() === '') {
      errors.push('Name is required and must be a non-empty string.');
    }
    if (typeof body.email !== 'string' || body.email.trim() === '') {
      errors.push('Email is required and must be a non-empty string.');
    }
    if (typeof body.age !== 'number' || Number.isNaN(body.age) || body.age <= 0) {
      errors.push('Age must be a positive number.');
    }
  } else {
    if ('name' in body && (typeof body.name !== 'string' || body.name.trim() === '')) {
      errors.push('Name must be a non-empty string when provided.');
    }
    if ('email' in body && (typeof body.email !== 'string' || body.email.trim() === '')) {
      errors.push('Email must be a non-empty string when provided.');
    }
    if ('age' in body && (typeof body.age !== 'number' || Number.isNaN(body.age) || body.age <= 0)) {
      errors.push('Age must be a positive number when provided.');
    }
  }

  if ('email' in body && typeof body.email === 'string' && body.email.trim() !== '' && !emailPattern.test(body.email.trim())) {
    errors.push('Email must be in a valid format.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

function findUserById(userId) {
  return users.find((user) => user.id === userId);
}

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running successfully.',
    timestamp: new Date().toISOString(),
  });
});

app.get('/users', (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

app.get('/users/:id', (req, res, next) => {
  try {
    const user = findUserById(req.params.id);

    if (!user) {
      const err = new Error('User not found.');
      err.statusCode = 404;
      throw err;
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

app.post('/users', (req, res, next) => {
  try {
    const validation = validateUserInput(req.body);

    if (!validation.isValid) {
      const error = new Error('Validation failed.');
      error.statusCode = 400;
      error.details = validation.errors;
      throw error;
    }

    const newUser = {
      id: uuidv4(),
      name: req.body.name.trim(),
      email: req.body.email.trim(),
      age: Number(req.body.age),
    };

    users.push(newUser);

    res.status(201).json({ success: true, message: 'User created successfully.', data: newUser });
  } catch (error) {
    next(error);
  }
});

app.put('/users/:id', (req, res, next) => {
  try {
    const user = findUserById(req.params.id);

    if (!user) {
      const error = new Error('User not found.');
      error.statusCode = 404;
      throw error;
    }

    const validation = validateUserInput(req.body, { allowPartial: true });
    if (!validation.isValid) {
      const error = new Error('Validation failed.');
      error.statusCode = 400;
      error.details = validation.errors;
      throw error;
    }

    const updatedUser = {
      ...user,
      name: req.body.name !== undefined ? req.body.name.trim() : user.name,
      email: req.body.email !== undefined ? req.body.email.trim() : user.email,
      age: req.body.age !== undefined ? Number(req.body.age) : user.age,
    };

    const index = users.findIndex((item) => item.id === req.params.id);
    users[index] = updatedUser;

    res.status(200).json({ success: true, message: 'User updated successfully.', data: updatedUser });
  } catch (error) {
    next(error);
  }
});

app.delete('/users/:id', (req, res, next) => {
  try {
    const index = users.findIndex((user) => user.id === req.params.id);

    if (index === -1) {
      const error = new Error('User not found.');
      error.statusCode = 404;
      throw error;
    }

    const deletedUser = users.splice(index, 1)[0];

    res.status(200).json({ success: true, message: 'User deleted successfully.', data: deletedUser });
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);

  const statusCode = err.statusCode || 500;
  const response = {
    success: false,
    message: err.message || 'Internal server error.',
  };

  if (err.details) {
    response.errors = err.details;
  }

  res.status(statusCode).json(response);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
