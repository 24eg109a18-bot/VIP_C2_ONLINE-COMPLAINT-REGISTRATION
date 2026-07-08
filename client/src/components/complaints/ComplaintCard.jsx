import { Link } from "react-router-dom";
import StatusStamp from "./StatusStamp";
import PriorityTag from "./PriorityTag";
import { formatTicketId, formatDate } from "../../utils/format";

const ComplaintCard = ({ complaint, linkPrefix = "/complaints" }) => {
  return (
    <Link
      to={`${linkPrefix}/${complaint._id}`}
      className="folder-card relative mt-4 block px-5 pt-6 pb-4 hover:-translate-y-0.5 transition-transform duration-150"
    >
      <span className="folder-tab">{formatTicketId(complaint._id, complaint.createdAt)}</span>

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-base font-medium text-ink truncate">
            {complaint.title}
          </h3>
          <p className="text-sm text-ink-soft mt-1 line-clamp-2">{complaint.description}</p>
        </div>
        <StatusStamp status={complaint.status} />
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-paper-line">
        <PriorityTag priority={complaint.priority} />
        <span className="text-xs text-ink-soft font-mono">
          Filed {formatDate(complaint.createdAt)}
        </span>
      </div>

      {complaint.assignedTo && (
        <p className="text-xs text-ink-soft mt-2">
          Handled by <span className="text-ink font-medium">{complaint.assignedTo.name}</span>
        </p>
      )}
    </Link>
  );
};

export default ComplaintCard;
