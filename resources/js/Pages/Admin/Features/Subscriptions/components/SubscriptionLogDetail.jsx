import AdminLayout from "../../../Layouts/AdminLayout";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US").format(Math.round(amount || 0));

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const getRemainingDays = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;

  const start = new Date(startDate);
  const end = new Date(endDate);

  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  return Math.max(
    0,
    Math.ceil((end - start) / (1000 * 60 * 60 * 24))
  );
};

function SubscriptionInfo({ title, subscription, badge }) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
          {title}
        </h3>

        {badge && (
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
            {badge}
          </span>
        )}
      </div>

      <div className="space-y-2.5 text-sm">
        <div>
          <p className="text-xs text-gray-500">Package</p>
          <p className="font-semibold">{subscription.package_name}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Plan</p>
          <p className="font-semibold">{subscription.plan_name}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Price</p>
          <p className="font-semibold">
            {formatCurrency(subscription.price)} MMK
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Subscribed At</p>
          <p className="font-medium">
            {formatDate(subscription.subscribed_at)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Expire On</p>
          <p className="font-medium">
            {formatDate(subscription.expired_at)}
          </p>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, strong, negative }) {
  return (
    <div className={`flex items-center justify-between gap-4 ${strong ? "border-t border-gray-300 pt-3" : ""}`}>
      <span className={strong ? "font-bold text-gray-900" : "text-gray-500"}>
        {label}
      </span>

      <span className={`${strong ? "text-base font-bold text-gray-900" : "font-medium text-gray-700"} ${negative ? "text-red-600" : ""}`}>
        {negative ? "-" : ""}
        {formatCurrency(value)} MMK
      </span>
    </div>
  );
}

export default function SubscriptionLogDetail({ log }) {
  const previous = log.previous_subscription;
  const current = log.new_subscription;

  if (!previous || !current) return null;

  const remainingDays = getRemainingDays(
    current.subscribed_at,
    previous.expired_at
  );

  const monthlyFee =
    previous.price / (previous.duration_months || 1);

  const dailyFee = monthlyFee / 30;

  const remainingBalance = Math.min(
    previous.price,
    dailyFee * remainingDays
  );

  const newSubtotal = Math.max(
    0,
    current.price - remainingBalance
  );

  const discount = current.discount_amount || 0;

  const total = Math.max(0, newSubtotal - discount);

  return (
    <div className="mx-auto w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      {/* HEADER */}
      <div className="mb-8 border-b border-gray-200 pb-5">
        <h2 className="text-xl font-bold text-gray-900">
          {current.module_name || "Subscription"}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Subscription Change Summary
        </p>

        <span className="mt-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
          {log.action}
        </span>
      </div>

      {/* PREVIOUS AND NEW SUBSCRIPTION */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">

        <SubscriptionInfo
          title="Previous Subscription"
          subscription={previous}
        />

        <SubscriptionInfo
          title="New Subscription"
          subscription={current}
          badge="NEW"
        />

      </div>

      {/* REMAINING BALANCE CALCULATION */}
      <div className="my-8 border-y border-dashed border-gray-300 py-6">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
          Remaining Balance Calculation
        </h3>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Fee Per Month</span>
            <span className="font-medium">
              {formatCurrency(previous.price)} / {previous.duration_months} = {formatCurrency(monthlyFee)} MMK
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Fee Per Day</span>
            <span className="font-medium">
              {formatCurrency(monthlyFee)} / 30 = {formatCurrency(dailyFee)} MMK
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Remaining Days</span>
            <span className="font-medium">
              {formatDate(current.subscribed_at)} - {formatDate(previous.expired_at)} = {remainingDays} Days
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="font-semibold text-gray-700">
              Remaining Balance
            </span>
            <span className="font-bold text-gray-900">
              {formatCurrency(dailyFee)} × {remainingDays} = {formatCurrency(remainingBalance)} MMK
            </span>
          </div>
        </div>
      </div>

      {/* TOTAL SUMMARY */}
      <div className="ml-auto w-full max-w-sm space-y-3">
        <SummaryRow
          label="New Subscription Price"
          value={current.price}
        />

        <SummaryRow
          label="Remaining Balance"
          value={remainingBalance}
          negative
        />

        <SummaryRow
          label="New Subtotal"
          value={newSubtotal}
          strong
        />

        <SummaryRow
          label="Discount"
          value={discount}
          negative
        />

        <SummaryRow
          label="Total"
          value={total}
          strong
        />
      </div>

      {/* FOOTER */}
      <div className="mt-10 border-t border-gray-200 pt-4 text-center">
        <p className="text-xs text-gray-400">
          Generated by Ophir Business Management
        </p>
      </div>

    </div>
  );
}

SubscriptionLogDetail.layout = (page) => <AdminLayout>{page}</AdminLayout>
