const taskService = require('../services/taskService');
const { Project } = require('../models');

async function create(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const { projectId } = req.body;
    // verify project belongs to tenant
    const project = await Project.findOne({ where: { id: projectId, tenantId } });
    if (!project) return res.status(400).json({ error: 'Invalid project' });
    const payload = Object.assign({}, req.body, { projectId });
    const t = await taskService.createTask(payload);
    return res.status(201).json(t);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function list(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const items = await taskService.listTasks(tenantId);
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function get(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const t = await taskService.getTaskById(req.params.id, tenantId);
    if (!t) return res.status(404).json({ error: 'Not found' });
    return res.json(t);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const t = await taskService.updateTask(req.params.id, tenantId, req.body);
    if (!t) return res.status(404).json({ error: 'Not found' });
    return res.json(t);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const ok = await taskService.deleteTask(req.params.id, tenantId);
    if (!ok) return res.status(404).json({ error: 'Not found' });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { create, list, get, update, remove };
