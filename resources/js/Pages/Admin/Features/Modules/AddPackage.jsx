
import { useEffect, useState } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import PageHeader from "../../Components/App/PageHeader";
import { BiCreditCard, BiLayer, BiListCheck, BiPackage, BiPlus, BiX } from "react-icons/bi";
import AdminLayout from "../../Layouts/AdminLayout";
import Input from "../../Components/Ui/Input";
import Button from "../../Components/Ui/Button";
import Select, { SelectOption } from "../../Components/Ui/Select";
import Field from "../../Components/Ui/Field";
import { router } from "@inertiajs/react";


const modules = [
  { id: 1, name: "HR Management" },
  { id: 2, name: "School Management" },
  { id: 3, name: "Inventory Management" },
  { id: 4, name: "Accounting Management" },
];

const packages = [
  { id: 1, name: "Starter" },
  { id: 2, name: "Basic" },
  { id: 3, name: "Standard" },
  { id: 4, name: "Premium" },
];

const plans = [
  { id: 1, name: "Monthly", duration: "1 Month" },
  { id: 2, name: "Quarterly", duration: "3 Months" },
  { id: 3, name: "Half-Yearly", duration: "6 Months" },
  { id: 4, name: "Yearly", duration: "12 Months" },
  { id: 5, name: "2 Years", duration: "24 Months" },
];

export default function AddPackage({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs();

  const [packageId, setPackageId] = useState(1);
  const [limitations, setLimitations] = useState(["", ""]);
  const [prices, setPrices] = useState({
    1: "",
    2: "",
    3: "",
    4: "",
    5: "",
  });

  const foundModule = modules.find(
    (module) => module.id === Number(id)
  );

  const addLimitation = () => {
    setLimitations((prev) => [...prev, ""]);
  };

  const removeLimitation = (index) => {
    setLimitations((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const updateLimitation = (index, value) => {
    setLimitations((prev) =>
      prev.map((item, i) => (i === index ? value : item))
    );
  };

  const updatePrice = (id, value) => {
    setPrices((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Breadcrumb Initializer
  useEffect(() => {
    setBreadcrumbs([
      { label: "Modules", href: "/admin/modules" },
      {
        label: foundModule?.name ?? "Detail",
      },
      { label: "Add Package" },
    ]);

    return () => setBreadcrumbs([]);
  }, [setBreadcrumbs, foundModule?.name, id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      module_id: Number(id),
      package_id: packageId,
      limitations: limitations.filter((item) => item.trim() !== ""),
      prices: plans.map((plan) => ({
        plan_id: plan.id,
        price: Number(prices[plan.id]) || 0,
      })),
    };

    console.log(payload);
  };

  return (
    <>
      <PageHeader
        title="Add Package"
        description="Add package to your module here."
        icon={BiPackage}
      />

      <form
        onSubmit={handleSubmit}
        className="w-full space-y-8 rounded-lg border bg-card p-6 mt-6"
      >
        {/* 01 - Basic Information */}
        <section className="space-y-5 border-b pb-8">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
              <BiLayer className="size-4" />
            </div>

            <div>
              <h3 className="font-semibold">Basic Information</h3>
              <p className="text-xs text-muted-foreground">
                Select package type.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Field label="Package" htmlFor="package" required>
              <Select
                className="w-full"
                value={packageId}
                onChange={(e) => setPackageId(Number(e.target.value))}
              >
                {packages.map((pkg) => (
                  <SelectOption key={pkg.id} value={pkg.id}>
                    {pkg.name}
                  </SelectOption>
                ))}
              </Select>
            </Field>
          </div>
        </section>

        {/* 02 - Limitations */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                <BiListCheck className="size-4" />
              </div>

              <div>
                <h3 className="font-semibold">Package Limitations</h3>
                <p className="text-xs text-muted-foreground">
                  Define what is included in this package.
                </p>
              </div>
            </div>

            <span className="text-xs text-muted-foreground">
              {limitations.length} items
            </span>
          </div>

          <div className="space-y-3 border-b pb-4">
            {limitations.map((limitation, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium text-muted-foreground">
                  {index + 1}
                </span>

                <Input
                  value={limitation}
                  onChange={(e) =>
                    updateLimitation(index, e.target.value)
                  }
                  placeholder="e.g. Up to 50 Employees"
                />

                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => removeLimitation(index)}
                >
                  <BiX className="size-4" />
                </Button>
              </div>
            ))}

            <div className="flex items-center justify-center">
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={addLimitation}
              >
                <BiPlus className="size-4" />
                Add Limitation
              </Button>
            </div>
          </div>
        </section>

        {/* 03 - Plan Pricing */}
        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
              <BiCreditCard className="size-4" />
            </div>

            <div>
              <h3 className="font-semibold">Plan Pricing</h3>
              <p className="text-xs text-muted-foreground">
                Set prices for each subscription duration.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_1fr]"
              >
                <div className="space-y-1">
                  <p className="text-sm font-medium">{plan.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {plan.duration}
                  </p>
                </div>

                <div className="relative">
                  <Input
                    type="number"
                    min="0"
                    value={prices[plan.id]}
                    onChange={(e) =>
                      updatePrice(plan.id, e.target.value)
                    }
                    placeholder="Enter price"
                    className="pr-14 tabular-nums"
                  />

                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    MMK
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
          <Button type="button" variant="outline" onClick={() => history.back()}>
            Cancel
          </Button>

          <Button type="submit">Add Package</Button>
        </div>
      </form>
    </>
  );
}

AddPackage.layout = (page) => <AdminLayout>{page}</AdminLayout>