const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = 5000;
const MODULES_FILE = path.join(__dirname, 'modules.json');

app.use(cors());
app.use(express.json());

async function getModules() {
  try {
    const data = await fs.readFile(MODULES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    const initialModules = [
      { id: 1, title: 'Модуль 1: Основи React та JSX', isCompleted: true },
      { id: 2, title: 'Модуль 2: Хуки (useState, useEffect, useRef)', isCompleted: false },
      { id: 3, title: 'Модуль 3: Робота з формами та API', isCompleted: false },
    ];
    await fs.writeFile(MODULES_FILE, JSON.stringify(initialModules, null, 2), 'utf-8');
    return initialModules;
  }
}

app.get('/api/modules', async (req, res) => {
  const modules = await getModules();
  res.json(modules);
});


app.patch('/api/modules/:id', async (req, res) => {
  try {
    const moduleId = Number(req.params.id);
    const { isCompleted } = req.body;

    const modules = await getModules();
    const moduleIndex = modules.findIndex((m) => m.id === moduleId);

    if (moduleIndex === -1) {
      return res.status(404).json({ message: 'Модуль не знайдено' });
    }

    modules[moduleIndex].isCompleted = Boolean(isCompleted);
    await fs.writeFile(MODULES_FILE, JSON.stringify(modules, null, 2), 'utf-8');

    res.status(200).json(modules[moduleIndex]);
  } catch (error) {
    console.error('Помилка оновлення модуля:', error);
    res.status(500).json({ message: 'Помилка сервера при оновленні статусу' });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
