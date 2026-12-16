/* eslint-disable react/prop-types */
import { statusClass, statusLabels } from "./orderUtils";

const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ${statusClass(status)}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-current" />
    {statusLabels[status] || status || "Processing"}
  </span>
);

export default StatusBadge;
