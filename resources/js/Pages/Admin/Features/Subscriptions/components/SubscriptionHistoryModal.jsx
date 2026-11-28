
import { useEffect, useState } from "react";
import { BiArrowBack, BiArrowToRight } from "react-icons/bi";
import Modal from "../../../Components/Ui/Modal";
import Button from "../../../Components/Ui/Button";
import SubscriptionLogDetail from "./SubscriptionLogDetail";
import { LuEye } from "react-icons/lu";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US").format(amount ?? 0);

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const ACTION_LABELS = {
  new: "New Subscription",
  upgrade: "Upgrade",
  downgrade: "Downgrade",
  renewal: "Renewal",
  cancel: "Cancellation",
  expire: "Expiration",
};

const ACTION_COLORS = {
  new: "bg-blue-50 text-blue-700",
  upgrade: "bg-green-50 text-green-700",
  downgrade: "bg-orange-50 text-orange-700",
  renewal: "bg-violet-50 text-violet-700",
  cancel: "bg-red-50 text-red-700",
  expire: "bg-gray-100 text-gray-600",
};

export default function SubscriptionHistoryModal({
  open,
  onClose,
  logs = [],
}) {
  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    if (!open) setSelectedLog(null);
  }, [open]);

  const handleClose = () => {
    setSelectedLog(null);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      size="lg"
      title={
        selectedLog
          ? "Subscription Log Details"
          : "Subscription History"
      }
      description={
        selectedLog
          ? "View subscription change information."
          : `${logs.length} subscription history records`
      }
      footer={
        selectedLog ? (
          <Button
            variant="secondary"
            onClick={() => setSelectedLog(null)}
          >
            <BiArrowBack size={16} />
            Back to History
          </Button>
        ) : (
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        )
      }
    >
      {selectedLog ? (
        <SubscriptionLogDetail log={selectedLog} />
      ) : (
        <div>
          {logs.length > 0 ? (
            logs.map((log) => {
              const action = log.action?.toLowerCase();

              return (
                <div
                  key={log.id}
                  className="flex items-center justify-between gap-4 border-b border-dashed border-border py-4 last:border-b-0"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold capitalize ${ACTION_COLORS[action] ||
                          "bg-gray-100 text-gray-600"
                          }`}
                      >
                        {ACTION_LABELS[action] || action}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        #{log.id}
                      </span>
                    </div>

                    <div className="text-sm font-semibold">
                      {log.previous_plan_name || "New"}{" "}
                      <span className="mx-1 text-muted-foreground">
                        →
                      </span>
                      {log.new_plan_name || "-"}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span>{formatDate(log.created_at)}</span>

                      <span>
                        Total: {formatCurrency(log.total_amount)} MMK
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedLog(log)}
                    title="View Details"
                    className="flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:bg-accent hover:text-foreground"
                  >
                    <LuEye size={20} />
                  </button>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-muted-foreground">
                No subscription history found.
              </p>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
