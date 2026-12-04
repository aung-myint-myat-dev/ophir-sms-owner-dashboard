import AdminLayout from "../../Layouts/AdminLayout";
import ContractForm from "./components/contract-form";

export default function Edit({ id }) {
  return <ContractForm id={id} />;
}

Edit.layout = (page) => <AdminLayout>{page}</AdminLayout>;
