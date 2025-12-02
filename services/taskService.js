const { Task, Project } = require('../models');

async function createTask(data) {
  // ensure project belongs to tenant is done at controller level
  return Task.create(data);
}

async function getTaskById(id, tenantId) {
  // join to project to ensure tenant scoping
  return Task.findOne({ where: { id }, include: [{ model: Project, where: { tenantId }, required: true }] });
}

async function listTasks(tenantId, options = {}) {
  return Task.findAll({ include: [{ model: Project, where: { tenantId }, required: true }], ...options });
}

async function updateTask(id, tenantId, data) {
  const task = await getTaskById(id, tenantId);
  if (!task) return null;
  return task.update(data);
}

async function deleteTask(id, tenantId) {
  const task = await getTaskById(id, tenantId);
  if (!task) return false;
  await task.destroy();
  return true;
}

module.exports = { createTask, getTaskById, listTasks, updateTask, deleteTask };
