import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useComplaint } from '../hooks/useComplaint';
import { useAddComment } from '../hooks/useAddComment';
import { ComplaintTimeline } from '../components/ComplaintTimeline';
import { UpdateStatusModal } from '../components/UpdateStatusModal';
import { 
  COMPLAINT_CATEGORY_LABELS, 
  COMPLAINT_PRIORITY_LABELS, 
  COMPLAINT_STATUS_LABELS,
  getComplaintPriorityColor,
  getComplaintStatusColor
} from '../../../types/complaint.types';
import { ArrowLeft, Edit2, Send, Paperclip } from 'lucide-react';
import { cn } from '../../../lib/cn';

export const ComplaintDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: complaint, isLoading } = useComplaint(id);
  const addComment = useAddComment();
  
  const [commentText, setCommentText] = useState('');
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  if (isLoading) {
    return <div className="p-6 max-w-5xl mx-auto animate-pulse flex flex-col gap-6"><div className="h-10 bg-[#1E293B] rounded w-1/3"></div><div className="h-64 bg-[#1E293B] rounded-xl"></div></div>;
  }

  if (!complaint) {
    return <div className="p-6 text-center text-white">Complaint not found.</div>;
  }

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !id) return;
    addComment.mutate({ id, data: { content: commentText, isInternal: false } }, {
      onSuccess: () => setCommentText('')
    });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <button 
        onClick={() => navigate('/complaints')}
        className="flex items-center text-slate-400 hover:text-white mb-6 transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Tickets
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Details & Comments */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#1E293B] rounded-xl border border-white/5 p-6 shadow-xl">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white">{complaint.title}</h1>
                <p className="text-slate-400 text-sm mt-1">Ticket {complaint.ticketNumber} • Filed on {new Date(complaint.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={cn('px-3 py-1 text-xs font-semibold rounded-full border', getComplaintStatusColor(complaint.status))}>
                  {COMPLAINT_STATUS_LABELS[complaint.status]}
                </span>
              </div>
            </div>

            <div className="prose prose-invert max-w-none text-slate-300 mb-6">
              <p>{complaint.description}</p>
            </div>

            {complaint.attachmentUrl && (
              <div className="mt-4 p-4 bg-[#0F172A] rounded-lg border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-300">
                  <Paperclip className="w-5 h-5 text-indigo-400" />
                  <span className="text-sm font-medium">Attachment</span>
                </div>
                <a href={complaint.attachmentUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
                  View File
                </a>
              </div>
            )}
            
            {complaint.resolutionSummary && (
              <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                <h3 className="text-emerald-400 font-semibold text-sm mb-2">Resolution Summary</h3>
                <p className="text-slate-300 text-sm">{complaint.resolutionSummary}</p>
              </div>
            )}
          </div>

          {/* Comments Section */}
          <div className="bg-[#1E293B] rounded-xl border border-white/5 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-white mb-6">Comments & Discussion</h3>
            
            <div className="space-y-6 mb-6">
              {complaint.comments.map(comment => (
                <div key={comment.id} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold flex-shrink-0">
                    {comment.authorName.charAt(0)}
                  </div>
                  <div className="flex-1 bg-[#0F172A] rounded-lg p-4 border border-white/5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-white text-sm">{comment.authorName}</span>
                      <span className="text-xs text-slate-500">{new Date(comment.createdAt).toLocaleString()}</span>
                    </div>
                    <p className="text-slate-300 text-sm">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddComment} className="flex gap-3 mt-6 pt-6 border-t border-white/10">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Type your comment..."
                className="flex-1 bg-[#0F172A] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={addComment.isPending || !commentText.trim()}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Metadata & Timeline */}
        <div className="space-y-6">
          <div className="bg-[#1E293B] rounded-xl border border-white/5 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Ticket Details</h3>
              <button 
                onClick={() => setIsUpdateModalOpen(true)}
                className="p-1.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-md transition-colors"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
            
            <dl className="space-y-4">
              <div>
                <dt className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Category</dt>
                <dd className="text-sm text-slate-300">{COMPLAINT_CATEGORY_LABELS[complaint.category]}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Priority</dt>
                <dd>
                  <span className={cn('px-2 py-0.5 text-xs font-medium rounded-md border', getComplaintPriorityColor(complaint.priority))}>
                    {COMPLAINT_PRIORITY_LABELS[complaint.priority]}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Complainant</dt>
                <dd className="text-sm text-slate-300">{complaint.isAnonymous ? 'Anonymous' : complaint.complainantName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Assigned To</dt>
                <dd className="text-sm text-slate-300">{complaint.assignedToName || 'Unassigned'}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-[#1E293B] rounded-xl border border-white/5 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-white mb-6">Timeline</h3>
            <ComplaintTimeline events={complaint.timeline} />
          </div>
        </div>
      </div>

      <UpdateStatusModal 
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        complaintId={complaint.id}
        currentStatus={complaint.status}
      />
    </div>
  );
};
