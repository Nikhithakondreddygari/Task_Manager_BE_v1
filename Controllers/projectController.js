const projectService = require('../services/projectService');

async function create(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const body = req.body;
    body.tenantId = tenantId;
    const p = await projectService.createProject(body);
    return res.status(201).json(p);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function list(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const items = await projectService.listProjects(tenantId);
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function get(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const p = await projectService.getProjectById(req.params.id, tenantId);
    if (!p) return res.status(404).json({ error: 'Not found' });
    return res.json(p);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const p = await projectService.updateProject(req.params.id, tenantId, req.body);
    if (!p) return res.status(404).json({ error: 'Not found' });
    return res.json(p);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const tenantId = req.user.tenantId;
    const ok = await projectService.deleteProject(req.params.id, tenantId);
    if (!ok) return res.status(404).json({ error: 'Not found' });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { create, list, get, update, remove };
