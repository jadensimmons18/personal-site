import { useState } from 'react'
import { LoadStatus } from '../components/LoadStatus.jsx'
import { OwnerActions } from '../components/OwnerActions.jsx'
import { PageHead } from '../components/PageHead.jsx'
import { ProjectForm } from '../components/ProjectForm.jsx'
import { ProjectPanel } from '../components/ProjectPanel.jsx'
import { SearchField } from '../components/SearchField.jsx'
import { remove, removeImage } from '../lib/content.js'
import { searchProjects } from '../lib/searchProjects.js'
import { useSite } from '../lib/site.js'

export function Projects() {
  const { projects, isOwner, reload } = useSite()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null) // a project, 'new' or null
  const searching = query.trim() !== ''
  const shown = searching ? searchProjects(projects, query) : projects

  async function deleteProject(project) {
    await remove('projects', project.id)
    await removeImage(project.image).catch(console.error)
    await reload()
  }

  return (
    <div className="projects-page">
      <PageHead title="Projects" />

      <div className="prose" role="search">
        <SearchField
          label="Search projects"
          hint="Search by title, tool, topic or category"
          value={query}
          onChange={setQuery}
        />
        <p className="search-status" role="status">
          {searching && (shown.length === 0
            ? `No projects match “${query.trim()}”.`
            : `${shown.length} ${shown.length === 1 ? 'project' : 'projects'} found`)}
        </p>
        <LoadStatus />
        {isOwner && <p className="add"><button className="btn" type="button" onClick={() => setEditing('new')}>Add a project</button></p>}
      </div>

      <div className="figure wide panels">
        {shown.map((project) => (
          <ProjectPanel
            key={project.id}
            project={project}
            actions={<OwnerActions title={project.title} onEdit={() => setEditing(project)} onDelete={() => deleteProject(project)} />}
          />
        ))}
      </div>

      {editing && <ProjectForm project={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
    </div>
  )
}
