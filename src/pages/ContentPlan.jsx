import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, Calendar, MessageSquare, X, Trash2, Send } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './ContentPlan.css';

const initialColumns = [
  { id: 'ideas', title: 'Brainstorm & Ideas' },
  { id: 'scripting', title: 'Scripting' },
  { id: 'filming', title: 'Filming' },
  { id: 'editing', title: 'Editing' },
  { id: 'ready', title: 'Ready to Post' }
];

const getPlatformBadge = (platform) => {
  if (platform === 'Instagram') return <span className="badge ig">IG</span>;
  if (platform === 'TikTok') return <span className="badge tt">TT</span>;
  if (platform === 'YouTube Shorts' || platform === 'YouTube') return <span className="badge yt">YT</span>;
  return null;
};

const ContentPlan = () => {
  const { tasks, setTasks, addTask, updateTask, deleteTask } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetColumn, setTargetColumn] = useState('ideas');
  const [activeTask, setActiveTask] = useState(null); // null means "New Idea", otherwise holds taskId
  
  // Form state
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [date, setDate] = useState('');
  const [tags, setTags] = useState('');
  const [description, setDescription] = useState('');
  const [draftUrl, setDraftUrl] = useState('');
  
  // Comment state for active task
  const [newComment, setNewComment] = useState('');

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const newTasks = Array.from(tasks);
    const taskIndex = newTasks.findIndex(t => t.id === draggableId);
    const [draggedTask] = newTasks.splice(taskIndex, 1);
    
    draggedTask.columnId = destination.droppableId;
    const destTasks = newTasks.filter(t => t.columnId === destination.droppableId);
    
    if (destTasks.length === 0) {
      newTasks.push(draggedTask);
    } else {
      if (destination.index >= destTasks.length) {
        const lastItem = destTasks[destTasks.length - 1];
        const insertIndex = newTasks.indexOf(lastItem) + 1;
        newTasks.splice(insertIndex, 0, draggedTask);
      } else {
        const itemAtDestIndex = destTasks[destination.index];
        const insertIndex = newTasks.indexOf(itemAtDestIndex);
        newTasks.splice(insertIndex, 0, draggedTask);
      }
    }
    setTasks(newTasks);
  };

  const handleOpenModal = (colId = 'ideas', task = null) => {
    setTargetColumn(colId);
    if (task) {
      setActiveTask(task.id);
      setTitle(task.title || '');
      setPlatform(task.platform || 'Instagram');
      setDate(task.date !== 'TBD' ? task.date : '');
      setTags(task.tags ? task.tags.join(', ') : '');
      setDescription(task.description || '');
      setDraftUrl(task.draftUrl || '');
    } else {
      setActiveTask(null);
      setTitle('');
      setPlatform('Instagram');
      setDate('');
      setTags('');
      setDescription('');
      setDraftUrl('');
    }
    setNewComment('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveTask(null);
  };

  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const taskData = {
      columnId: targetColumn,
      title,
      platform,
      date: date || 'TBD',
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      description,
      draftUrl
    };

    if (activeTask) {
      updateTask(activeTask, taskData);
    } else {
      addTask({
        ...taskData,
        id: `t${Date.now()}`,
        comments: []
      });
    }
    handleCloseModal();
  };

  const handleDeleteTask = (e, taskId) => {
    e.stopPropagation(); // Prevent opening the modal
    if (window.confirm("Are you sure you want to delete this content idea?")) {
      deleteTask(taskId);
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim() || !activeTask) return;
    
    const task = tasks.find(t => t.id === activeTask);
    if (task) {
      const updatedComments = [...(task.comments || []), {
        id: Date.now(),
        text: newComment,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      }];
      updateTask(activeTask, { comments: updatedComments });
      setNewComment('');
    }
  };

  // Find the active task object to render its comments
  const currentTask = activeTask ? tasks.find(t => t.id === activeTask) : null;

  return (
    <div className="content-plan-page">
      <header className="page-header">
        <div>
          <h1 className="serif-title">Content Pipeline</h1>
          <p className="text-small" style={{marginTop: '8px'}}>Manage your content lifecycle from idea to publication.</p>
        </div>
        <button className="btn-primary-small" onClick={() => handleOpenModal('ideas')}>
          <Plus size={16} />
          New Idea
        </button>
      </header>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="kanban-board">
          {initialColumns.map(column => (
            <Droppable key={column.id} droppableId={column.id}>
              {(provided, snapshot) => (
                <div 
                  className={`kanban-column ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <div className="column-header">
                    <h3 className="column-title">{column.title}</h3>
                    <span className="column-count">
                      {tasks.filter(t => t.columnId === column.id).length}
                    </span>
                  </div>
                  
                  <div className="column-content">
                    {tasks
                      .filter(t => t.columnId === column.id)
                      .map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div 
                              className={`kanban-card ${snapshot.isDragging ? 'is-dragging' : ''}`}
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{...provided.draggableProps.style}}
                              onClick={() => handleOpenModal(column.id, task)}
                            >
                               <div className="card-header">
                                  {getPlatformBadge(task.platform)}
                                  <div>
                                    <button 
                                      className="icon-btn text-danger" 
                                      onClick={(e) => handleDeleteTask(e, task.id)}
                                      title="Delete Card"
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                               </div>
                               <h4 className="card-title-text">{task.title}</h4>
                               
                               <div className="card-tags">
                                 {task.tags && task.tags.map(tag => (
                                   <span key={tag} className="tag-pill">{tag}</span>
                                 ))}
                               </div>
                               
                               <div className="card-footer">
                                 <div className="card-meta">
                                   <Calendar size={14} />
                                   <span>{task.date}</span>
                                 </div>
                                 <div className="card-meta">
                                   <MessageSquare size={14} />
                                   <span>{task.comments ? task.comments.length : 0}</span>
                                 </div>
                               </div>
                            </div>
                          )}
                        </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                  <button className="add-card-btn" onClick={() => handleOpenModal(column.id)}>
                    <Plus size={16} /> Add a card
                  </button>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      {/* Task Modal (New or Edit) */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: activeTask ? '800px' : '500px', display: 'flex', flexDirection: activeTask ? 'row' : 'column', gap: '2rem' }}>
            
            {/* Form Section */}
            <div style={{ flex: 1 }}>
              <div className="modal-header">
                <h2 className="modal-title">{activeTask ? 'Edit Content Idea' : 'New Content Idea'}</h2>
                {!activeTask && (
                  <button className="icon-btn close-btn" onClick={handleCloseModal}>
                    <X size={24} />
                  </button>
                )}
              </div>
              
              <form onSubmit={handleSaveTask}>
                <div className="form-group" style={{marginBottom: '1rem'}}>
                  <label>Title</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. Mechanical Keyboard Sound Test"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem'}}>
                  <div className="form-group">
                    <label>Platform</label>
                    <select className="form-input" value={platform} onChange={e => setPlatform(e.target.value)}>
                      <option value="Instagram">Instagram</option>
                      <option value="TikTok">TikTok</option>
                      <option value="YouTube">YouTube</option>
                      <option value="YouTube Shorts">YouTube Shorts</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Target Date</label>
                    <input 
                      type="date" 
                      className="form-input" 
                      value={date}
                      onChange={e => setDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group" style={{marginBottom: '1rem'}}>
                  <label>Tags (comma separated)</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. Tech, ASMR, Review"
                    value={tags}
                    onChange={e => setTags(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{marginBottom: '1rem'}}>
                  <label>Description (Optional)</label>
                  <textarea 
                    className="form-input" 
                    placeholder="Brief description or hook idea..."
                    rows={2}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{marginBottom: '1.5rem'}}>
                  <label>Draft Link (Optional)</label>
                  <input 
                    type="url" 
                    className="form-input" 
                    placeholder="e.g. Notion or Google Docs link"
                    value={draftUrl}
                    onChange={e => setDraftUrl(e.target.value)}
                  />
                </div>

                <div className="form-actions" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {activeTask ? (
                    <button 
                      type="button" 
                      className="btn-outline" 
                      style={{ borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}
                      onClick={() => {
                        const baseUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE";
                        const text = encodeURIComponent(`Upload Content: ${title}`);
                        let details = `Platform: ${platform}\n\n`;
                        if (description) details += `${description}\n\n`;
                        if (draftUrl) details += `Draft Link: ${draftUrl}`;
                        
                        let dateParam = '';
                        if (date && date !== 'TBD') {
                          // date is YYYY-MM-DD
                          const cleanDate = date.replace(/-/g, '');
                          // All day event format: YYYYMMDD/YYYYMMDD (next day for end)
                          const nextDay = new Date(date);
                          nextDay.setDate(nextDay.getDate() + 1);
                          const nextDayStr = nextDay.toISOString().split('T')[0].replace(/-/g, '');
                          dateParam = `&dates=${cleanDate}/${nextDayStr}`;
                        }
                        
                        window.open(`${baseUrl}&text=${text}&details=${encodeURIComponent(details)}${dateParam}`, '_blank');
                      }}
                    >
                      <Calendar size={16} /> Add to G-Calendar
                    </button>
                  ) : <div></div>}
                  
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button type="button" className="btn-outline" onClick={handleCloseModal}>Cancel</button>
                    <button type="submit" className="btn-primary-small">{activeTask ? 'Save Changes' : 'Create Task'}</button>
                  </div>
                </div>
              </form>
            </div>

            {/* Comments Section (Only visible when editing) */}
            {activeTask && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderLeft: '1px solid var(--border-color)', paddingLeft: '2rem', position: 'relative' }}>
                <div className="modal-header" style={{ marginBottom: '1rem' }}>
                  <h3 className="section-title">Comments & Notes</h3>
                  <button className="icon-btn close-btn" onClick={handleCloseModal}>
                    <X size={24} />
                  </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingBottom: '4rem' }}>
                  {currentTask?.comments && currentTask.comments.length > 0 ? (
                    currentTask.comments.map(c => (
                      <div key={c.id} style={{ background: 'var(--bg-primary)', padding: '12px', borderRadius: '8px' }}>
                        <p style={{ fontSize: '0.9rem' }}>{c.text}</p>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '4px', display: 'block' }}>{c.timestamp}</span>
                      </div>
                    ))
                  ) : (
                    <div style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem', textAlign: 'center', marginTop: '2rem' }}>
                      No comments yet. Add notes or hooks here!
                    </div>
                  )}
                </div>

                {/* Comment Input */}
                <div style={{ position: 'absolute', bottom: 0, left: '2rem', right: 0, background: 'var(--bg-secondary)', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '8px' }}>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Write a comment..." 
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                  />
                  <button className="btn-primary-small" style={{ padding: '8px' }} onClick={handleAddComment}>
                    <Send size={16} />
                  </button>
                </div>
              </div>
            )}
            
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentPlan;
