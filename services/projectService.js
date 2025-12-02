const { Project } = require('../models');

async function createProject(data) {
  return Project.create(data);
}

async function getProjectById(id, tenantId) {
  return Project.findOne({ where: { id, tenantId } });
}

async function listProjects(tenantId, options = {}) {
  return Project.findAll({ where: { tenantId }, ...options });
}

async function updateProject(id, tenantId, data) {
  const proj = await getProjectById(id, tenantId);
  if (!proj) return null;
  return proj.update(data);
}

async function deleteProject(id, tenantId) {
  const proj = await getProjectById(id, tenantId);
  if (!proj) return false;
  await proj.destroy();
  return true;
}

module.exports = { createProject, getProjectById, listProjects, updateProject, deleteProject };
