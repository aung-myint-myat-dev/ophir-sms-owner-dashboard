
import { useEffect } from "react";
import { router } from "@inertiajs/react";
import {
  BiArrowBack,
  BiLoader,
  BiPlus,
  BiTrash,
} from "react-icons/bi";

import { packages } from "../../../Database/packages";
import { schools } from "../../../Database/schools";

import Button from "../../../Components/Ui/Button";
import Card from "../../../Components/Ui/Card";
import Field from "../../../Components/Ui/Field";
import Input from "../../../Components/Ui/Input";
import Select, { SelectOption } from "../../../Components/Ui/Select";
import Textarea from "../../../Components/Ui/Textarea";

import PageHeader from "../../../Components/App/PageHeader";
import useBreadcurmbs from "../../../Hooks/use-breadcrumbs";

import useForm from "../hooks/use-form";
import { CONTRACT_STATUSES } from "../libs/constants";


const NUMERIC_FIELDS = [
  {
    name: "number_of_student",
    label: "Number of Students",
    min: "1",
  },
  {
    name: "price_per_student",
    label: "Price Per Student (MMK)",
    min: "0",
  },
  {
    name: "installation_and_trainning_fee",
    label: "Installation and Training Fee (MMK)",
    min: "0",
  },
  {
    name: "cancellation_fee",
    label: "Cancellation Fee (MMK)",
    min: "0",
  },
];


function nextId(items) {
  return (
    items.reduce(
      (max, item) => Math.max(max, Number(item.id) || 0),
      0
    ) + 1
  );
}


export default function ContractForm({ id }) {
  const isEdit = id !== undefined && id !== null;

  const {
    form,
    setForm,
    errors,
    loading,
    handleSubmit,
  } = useForm(id);

  const { setBreadcrumbs } = useBreadcurmbs();


  useEffect(() => {
    setBreadcrumbs([
      {
        label: "Contracts",
        href: "/admin/contracts",
      },
      ...(isEdit
        ? [
          {
            label: `Contract #${id}`,
            href: `/admin/contracts/${id}`,
          },
        ]
        : []),
      {
        label: isEdit ? "Edit Contract" : "Create Contract",
      },
    ]);

    return () => setBreadcrumbs([]);
  }, [id, isEdit, setBreadcrumbs]);


  const setValue = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };


  const save = async (event) => {
    event.preventDefault();

    const saved = await handleSubmit();

    if (saved) {
      router.visit(`/admin/contracts/${saved.id}`);
    }
  };


  // Terms & Conditions - Group Management

  const addGroup = () =>
    setForm((current) => ({
      ...current,
      terms_and_conditions: [
        ...(current.terms_and_conditions ?? []),
        {
          id: nextId(current.terms_and_conditions ?? []),
          title: "",
          items: [],
        },
      ],
    }));


  const updateGroup = (groupId, updates) =>
    setForm((current) => ({
      ...current,
      terms_and_conditions: current.terms_and_conditions.map((group) =>
        group.id === groupId
          ? {
            ...group,
            ...updates,
          }
          : group
      ),
    }));


  const deleteGroup = (groupId) =>
    setForm((current) => ({
      ...current,
      terms_and_conditions: current.terms_and_conditions.filter(
        (group) => group.id !== groupId
      ),
    }));


  // Terms & Conditions - Individual Term Management

  const addTerm = (groupId) =>
    setForm((current) => ({
      ...current,
      terms_and_conditions: current.terms_and_conditions.map((group) =>
        group.id === groupId
          ? {
            ...group,
            items: [
              ...(group.items ?? []),
              {
                id: nextId(group.items ?? []),
                content: "",
              },
            ],
          }
          : group
      ),
    }));


  const updateTerm = (groupId, termId, content) =>
    setForm((current) => ({
      ...current,
      terms_and_conditions: current.terms_and_conditions.map((group) =>
        group.id === groupId
          ? {
            ...group,
            items: group.items.map((item) =>
              item.id === termId
                ? {
                  ...item,
                  content,
                }
                : item
            ),
          }
          : group
      ),
    }));


  const deleteTerm = (groupId, termId) =>
    setForm((current) => ({
      ...current,
      terms_and_conditions: current.terms_and_conditions.map((group) =>
        group.id === groupId
          ? {
            ...group,
            items: group.items.filter(
              (item) => item.id !== termId
            ),
          }
          : group
      ),
    }));


  return (
    <>
      <PageHeader
        title={isEdit ? "Edit Contract" : "Create Contract"}
        description={
          isEdit
            ? "Update contract details and terms."
            : "Add a new contract for a school."
        }
      />

      <form onSubmit={save} className="mt-3 space-y-5">

        {/* Contract Information */}
        <Card
          title="Contract Information"
          description="Set the school, package, contract period, and fees."
        >
          <section className="mt-5 grid gap-4 sm:grid-cols-2">

            {/* Package */}
            <Field
              label="Package"
              htmlFor="package_id"
              required
              error={errors.package_id}
            >
              <Select
                id="package_id"
                name="package_id"
                value={form.package_id}
                onChange={setValue}
                placeholder="Select package"
              >
                {packages.map((item) => (
                  <SelectOption key={item.id} value={item.id}>
                    {item.name}
                  </SelectOption>
                ))}
              </Select>
            </Field>


            {/* School */}
            <Field
              label="School"
              htmlFor="school_id"
              required
              error={errors.school_id}
            >
              <Select
                id="school_id"
                name="school_id"
                value={form.school_id}
                onChange={setValue}
                placeholder="Select school"
              >
                {schools.map((item) => (
                  <SelectOption key={item.id} value={item.id}>
                    {item.name}
                  </SelectOption>
                ))}
              </Select>
            </Field>


            {/* Contract Period */}
            <Field
              label="Start Date"
              htmlFor="start_date"
              required
              error={errors.start_date}
            >
              <Input
                id="start_date"
                name="start_date"
                type="date"
                value={form.start_date}
                onChange={setValue}
              />
            </Field>

            <Field
              label="End Date"
              htmlFor="end_date"
              required
              error={errors.end_date}
            >
              <Input
                id="end_date"
                name="end_date"
                type="date"
                value={form.end_date}
                onChange={setValue}
              />
            </Field>


            {/* Pricing and Students */}
            {NUMERIC_FIELDS.map(({ name, label, min }) => (
              <Field
                key={name}
                label={label}
                htmlFor={name}
                required
                error={errors[name]}
              >
                <Input
                  id={name}
                  name={name}
                  type="number"
                  min={min}
                  step="1"
                  value={form[name]}
                  onChange={setValue}
                />
              </Field>
            ))}


            {/* Status */}
            <Field
              label="Status"
              htmlFor="status"
              required
              error={errors.status}
            >
              <Select
                id="status"
                name="status"
                value={form.status}
                onChange={setValue}
                placeholder="Select status"
              >
                {CONTRACT_STATUSES.map((status) => (
                  <SelectOption key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectOption>
                ))}
              </Select>
            </Field>


            {/* Note */}
            <Field
              label="Note"
              htmlFor="note"
              error={errors.note}
            >
              <Input
                id="note"
                name="note"
                value={form.note}
                onChange={setValue}
                placeholder="Optional contract notes"
              />
            </Field>

          </section>
        </Card>


        {/* Terms & Conditions */}
        <Card
          title="Terms & Conditions"
          description="Organize contract terms into titled sections."
        >
          <div className="mt-5 space-y-4">

            {(form.terms_and_conditions ?? []).map((group) => (
              <section
                key={group.id}
                className="space-y-4 rounded-lg border border-border p-4"
              >

                {/* Group Title */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="flex-1">
                    <Field
                      label="Section Title"
                      htmlFor={`terms-group-${group.id}`}
                    >
                      <Input
                        id={`terms-group-${group.id}`}
                        value={group.title}
                        onChange={(event) =>
                          updateGroup(group.id, {
                            title: event.target.value,
                          })
                        }
                        placeholder="e.g. Payment Related"
                      />
                    </Field>
                  </div>

                  <Button
                    type="button"
                    variant="destructive"
                    icon={BiTrash}
                    onClick={() => deleteGroup(group.id)}
                  >
                    Delete Section
                  </Button>
                </div>


                {/* Group Terms */}
                <ol className="space-y-3">
                  {(group.items ?? []).map((item, index) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-3"
                    >
                      <span className="pt-2 text-sm font-semibold text-muted-foreground">
                        {index + 1}.
                      </span>

                      <div className="flex-1">
                        <Input
                          aria-label={`Term ${index + 1} in ${group.title || "section"}`}
                          value={item.content}
                          onChange={(event) =>
                            updateTerm(
                              group.id,
                              item.id,
                              event.target.value
                            )
                          }
                          placeholder="Enter a contract term"
                        />
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        className="px-3"
                        aria-label={`Delete term ${index + 1}`}
                        onClick={() =>
                          deleteTerm(group.id, item.id)
                        }
                      >
                        <BiTrash size={16} />
                      </Button>
                    </li>
                  ))}
                </ol>


                {/* Add Term */}
                <Button
                  type="button"
                  variant="link"
                  onClick={() => addTerm(group.id)}
                >
                  + Add Term
                </Button>

              </section>
            ))}


            {/* Add Group */}
            <Button
              type="button"
              variant="outline"
              icon={BiPlus}
              onClick={addGroup}
            >
              Add Section
            </Button>

          </div>
        </Card>


        {/* Form Actions */}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              router.visit(
                isEdit
                  ? `/admin/contracts/${id}`
                  : "/admin/contracts"
              )
            }
            disabled={loading}
          >
            Cancel
          </Button>

          <Button type="submit" disabled={loading}>
            {loading && (
              <BiLoader className="animate-spin" />
            )}

            {loading
              ? "Saving..."
              : isEdit
                ? "Update Contract"
                : "Create Contract"}
          </Button>
        </div>

      </form>
    </>
  );
}
